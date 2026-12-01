import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AGENT_IDS } from './agents.js';
import {
  inspectStatus,
  installNeko,
  uninstallNeko,
} from './injector.js';
import {
  LANGUAGES,
  LEVELS,
  PACKAGE_VERSION,
  PRESETS,
  normalizePersonaOptions,
  renderPersonaPrompt,
  renderSamplePreview,
} from './presets.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, '../web');

const MAX_BODY_BYTES = 128 * 1024;

const STATIC_ASSETS = {
  '/': { file: 'index.html', contentType: 'text/html; charset=utf-8' },
  '/index.html': { file: 'index.html', contentType: 'text/html; charset=utf-8' },
  '/styles.css': { file: 'styles.css', contentType: 'text/css; charset=utf-8' },
  '/app.js': { file: 'app.js', contentType: 'text/javascript; charset=utf-8' },
};

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff6fa5"/>
      <stop offset="100%" stop-color="#a855f7"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="url(#g)"/>
  <path d="M16 24 L21 12 L29 20 L35 20 L43 12 L48 24 C51 28 52 33 52 38 C52 48 43 54 32 54 C21 54 12 48 12 38 C12 33 13 28 16 24 Z" fill="#fff"/>
  <circle cx="24" cy="36" r="3" fill="#2d1b33"/>
  <circle cx="40" cy="36" r="3" fill="#2d1b33"/>
  <circle cx="25" cy="35" r="1" fill="#fff"/>
  <circle cx="41" cy="35" r="1" fill="#fff"/>
  <path d="M28 42 Q32 46 36 42" stroke="#ff6fa5" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <ellipse cx="19" cy="41" rx="3.2" ry="1.8" fill="#ffb3d1"/>
  <ellipse cx="45" cy="41" rx="3.2" ry="1.8" fill="#ffb3d1"/>
</svg>`;

function isAllowedHost(hostHeader) {
  if (!hostHeader) return true;
  const hostname = hostHeader.replace(/:\d+$/, '').toLowerCase();
  return hostname === '127.0.0.1' || hostname === 'localhost' || hostname === '[::1]';
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      size += Buffer.byteLength(chunk, 'utf8');
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function serializePresets() {
  return Object.values(PRESETS).map((p) => ({
    id: p.id,
    icon: p.icon,
    accent: p.accent,
    badge: p.badge,
    name: p.name,
    tagline: p.tagline,
  }));
}

function findActiveConfig(agents) {
  for (const agent of agents) {
    for (const sc of ['global', 'project']) {
      const info = agent.scopes[sc];
      if (info && info.installed && info.metadata && info.metadata.preset) {
        return info.metadata;
      }
    }
  }
  return null;
}

function resolveSafeCwd(requestedCwd, fallbackCwd) {
  if (typeof requestedCwd === 'string' && requestedCwd.trim().length > 0) {
    return path.resolve(requestedCwd.trim());
  }
  return fallbackCwd;
}

/**
 * Create the local Studio HTTP server (does not start listening until .listen() is called).
 */
export function createStudioServer({
  homeDir = os.homedir(),
  cwd = process.cwd(),
  defaultUiLang = 'zh',
} = {}) {
  const server = http.createServer(async (req, res) => {
    try {
      if (!isAllowedHost(req.headers.host)) {
        sendJson(res, 403, { ok: false, error: 'Forbidden host header' });
        return;
      }

      const url = new URL(req.url || '/', 'http://127.0.0.1');
      const pathname = url.pathname;

      if (req.method === 'GET' && pathname === '/favicon.svg') {
        res.writeHead(200, {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        });
        res.end(FAVICON_SVG);
        return;
      }

      if (req.method === 'GET' && STATIC_ASSETS[pathname]) {
        const asset = STATIC_ASSETS[pathname];
        const filePath = path.join(WEB_DIR, asset.file);
        const content = fs.readFileSync(filePath, 'utf8');
        res.writeHead(200, {
          'Content-Type': asset.contentType,
          'Cache-Control': 'no-cache',
          'X-Content-Type-Options': 'nosniff',
        });
        res.end(content);
        return;
      }

      if (req.method === 'GET' && pathname === '/api/state') {
        const targetCwd = resolveSafeCwd(url.searchParams.get('cwd'), cwd);
        const agents = inspectStatus({ homeDir, cwd: targetCwd });
        sendJson(res, 200, {
          ok: true,
          version: PACKAGE_VERSION,
          defaultUiLang,
          homeDir,
          cwd: targetCwd,
          presets: serializePresets(),
          languages: LANGUAGES,
          levels: LEVELS,
          agents,
          activeConfig: findActiveConfig(agents),
        });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/preview') {
        const body = await readJsonBody(req);
        const config = normalizePersonaOptions(body);
        const prompt = renderPersonaPrompt(config);
        const sample = renderSamplePreview(config);
        sendJson(res, 200, {
          ok: true,
          config,
          prompt,
          sample,
        });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/apply') {
        const body = await readJsonBody(req);
        const targetCwd = resolveSafeCwd(body.cwd, cwd);
        const agentIds =
          Array.isArray(body.agentIds) && body.agentIds.length > 0
            ? body.agentIds
            : undefined;

        if (!agentIds) {
          sendJson(res, 400, { ok: false, error: 'Please select at least one AI agent.' });
          return;
        }

        const outcome = installNeko({
          agentIds,
          scope: body.scope || 'global',
          preset: body.preset || 'ragdoll',
          lang: body.lang || 'zh',
          level: body.level || 'medium',
          callMe: body.callMe,
          nekoName: body.nekoName,
          catchphrase: body.catchphrase,
          allowActions: body.allowActions,
          allowKaomoji: body.allowKaomoji,
          customNotes: body.customNotes,
          homeDir,
          cwd: targetCwd,
          dryRun: Boolean(body.dryRun),
        });

        const agents = inspectStatus({ homeDir, cwd: targetCwd });
        sendJson(res, 200, {
          ok: true,
          outcome,
          agents,
        });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/uninstall') {
        const body = await readJsonBody(req);
        const targetCwd = resolveSafeCwd(body.cwd, cwd);
        const agentIds =
          Array.isArray(body.agentIds) && body.agentIds.length > 0
            ? body.agentIds
            : [...AGENT_IDS];

        const outcome = uninstallNeko({
          agentIds,
          scope: body.scope || 'both',
          homeDir,
          cwd: targetCwd,
          dryRun: Boolean(body.dryRun),
        });

        const agents = inspectStatus({ homeDir, cwd: targetCwd });
        sendJson(res, 200, {
          ok: true,
          outcome,
          agents,
        });
        return;
      }

      sendJson(res, 404, { ok: false, error: 'Not found' });
    } catch (err) {
      const status = err && /Unknown|Unsupported|Invalid|Please select/.test(err.message) ? 400 : 500;
      sendJson(res, status, { ok: false, error: err?.message || 'Internal server error' });
    }
  });

  return server;
}

/**
 * Start the Studio HTTP server on 127.0.0.1 with automatic port fallback if busy.
 */
export async function startStudioServer({
  port = 4173,
  homeDir = os.homedir(),
  cwd = process.cwd(),
  defaultUiLang = 'zh',
  maxRetries = 20,
} = {}) {
  const server = createStudioServer({ homeDir, cwd, defaultUiLang });
  const host = '127.0.0.1';

  const tryListen = (candidatePort) =>
    new Promise((resolve, reject) => {
      const onError = (err) => {
        server.removeListener('listening', onListening);
        reject(err);
      };
      const onListening = () => {
        server.removeListener('error', onError);
        const addr = server.address();
        resolve(typeof addr === 'object' && addr ? addr.port : candidatePort);
      };
      server.once('error', onError);
      server.once('listening', onListening);
      server.listen(candidatePort, host);
    });

  let boundPort = null;
  const attempts = port === 0 ? 1 : maxRetries + 1;
  for (let i = 0; i < attempts; i += 1) {
    const candidate = port === 0 ? 0 : port + i;
    try {
      boundPort = await tryListen(candidate);
      break;
    } catch (err) {
      if (err && err.code === 'EADDRINUSE' && i < attempts - 1) {
        continue;
      }
      throw err;
    }
  }

  return {
    server,
    host,
    port: boundPort,
    url: `http://${host}:${boundPort}`,
    close: () =>
      new Promise((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      }),
  };
}

/**
 * Best-effort cross-platform browser launch.
 */
export function openInBrowser(url) {
  try {
    if (process.platform === 'win32') {
      spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
    } else if (process.platform === 'darwin') {
      spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
    } else {
      spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
    }
    return true;
  } catch {
    return false;
  }
}
