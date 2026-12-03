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
import {
  MAX_WALLPAPER_BYTES,
  applyWallpaper,
  deleteWallpaper,
  listWallpaperState,
  resolveWallpaperFile,
  revertWallpaper,
  saveUploadedWallpaper,
} from './wallpaper.js';

let seaModulePromise = null;

async function getSeaModule() {
  if (!seaModulePromise) {
    seaModulePromise = import('node:sea').catch(() => null);
  }
  return seaModulePromise;
}

export async function isRunningInSea() {
  const sea = await getSeaModule();
  return Boolean(sea && typeof sea.isSea === 'function' && sea.isSea());
}

function resolveWebDir() {
  try {
    const dir = path.dirname(fileURLToPath(import.meta.url));
    return path.resolve(dir, '../web');
  } catch {
    return path.resolve(process.cwd(), 'web');
  }
}

async function loadWebAsset(filename) {
  const sea = await getSeaModule();
  if (sea && typeof sea.isSea === 'function' && sea.isSea()) {
    return sea.getAsset(`web/${filename}`, 'utf8');
  }
  return fs.readFileSync(path.join(resolveWebDir(), filename), 'utf8');
}

const MAX_BODY_BYTES = 128 * 1024;

const STATIC_ASSETS = {
  '/': { file: 'index.html', contentType: 'text/html; charset=utf-8' },
  '/index.html': { file: 'index.html', contentType: 'text/html; charset=utf-8' },
  '/styles.css': { file: 'styles.css', contentType: 'text/css; charset=utf-8' },
  '/app.js': { file: 'app.js', contentType: 'text/javascript; charset=utf-8' },
};

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2c2c2e"/>
      <stop offset="100%" stop-color="#111113"/>
    </linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="cat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#d2d2d7"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="15" fill="url(#bg)" stroke="url(#rim)" stroke-width="1.5"/>
  <path d="M18 33 C18 27 19.5 19.5 22 17 C24.2 15.2 27.6 19.8 29.2 22.5 C31 22.1 33 22.1 34.8 22.5 C36.4 19.8 39.8 15.2 42 17 C44.5 19.5 46 27 46 33 C46 42.5 39.8 48 32 48 C24.2 48 18 42.5 18 33 Z" fill="url(#cat)"/>
  <circle cx="26.2" cy="34.5" r="2.3" fill="#1d1d1f"/>
  <circle cx="37.8" cy="34.5" r="2.3" fill="#1d1d1f"/>
  <path d="M29.4 39.4 Q32 41.6 34.6 39.4" fill="none" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round"/>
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

function readRawBody(req, maxBytes = MAX_WALLPAPER_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Image exceeds maximum size of 15 MB.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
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
    accentDark: p.accentDark || p.accent,
    accentPair: p.accentPair || '#a855f7',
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
        const content = await loadWebAsset(asset.file);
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
        const wallpaperState = listWallpaperState({ homeDir });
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
          studioWallpaper: wallpaperState.studio,
        });
        return;
      }

      if (req.method === 'GET' && pathname === '/api/wallpapers') {
        const wallpaperState = listWallpaperState({ homeDir });
        sendJson(res, 200, { ok: true, ...wallpaperState });
        return;
      }

      if (req.method === 'GET' && pathname.startsWith('/api/wallpapers/file/')) {
        const id = decodeURIComponent(pathname.slice('/api/wallpapers/file/'.length));
        const resolved = resolveWallpaperFile({ id, homeDir });
        const data = fs.readFileSync(resolved.filePath);
        res.writeHead(200, {
          'Content-Type': resolved.mimeType,
          'Content-Length': data.length,
          'Cache-Control': 'private, max-age=3600',
          'X-Content-Type-Options': 'nosniff',
        });
        res.end(data);
        return;
      }

      if (req.method === 'POST' && pathname === '/api/wallpapers/upload') {
        const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
        let buffer;
        let filename = 'wallpaper.png';
        let mimeType = contentType;

        if (contentType === 'application/json') {
          const body = await readJsonBody(req);
          if (typeof body.dataUrl === 'string') {
            const match = body.dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
            if (!match) throw new Error('Invalid image data URL.');
            mimeType = match[1];
            buffer = Buffer.from(match[2], 'base64');
          } else if (typeof body.base64 === 'string') {
            mimeType = body.mimeType || 'image/png';
            buffer = Buffer.from(body.base64, 'base64');
          } else {
            throw new Error('Missing image payload.');
          }
          filename = body.filename || filename;
        } else {
          buffer = await readRawBody(req, MAX_WALLPAPER_BYTES);
          const rawHeaderName = req.headers['x-filename'];
          if (typeof rawHeaderName === 'string' && rawHeaderName.trim()) {
            try {
              filename = decodeURIComponent(rawHeaderName.trim());
            } catch {
              filename = rawHeaderName.trim();
            }
          }
        }

        const saved = saveUploadedWallpaper({ filename, mimeType, buffer, homeDir });
        const wallpaperState = listWallpaperState({ homeDir });
        sendJson(res, 200, { ok: true, wallpaper: saved, ...wallpaperState });
        return;
      }

      if (req.method === 'DELETE' && pathname.startsWith('/api/wallpapers/')) {
        const id = decodeURIComponent(pathname.slice('/api/wallpapers/'.length));
        deleteWallpaper({ id, homeDir });
        const wallpaperState = listWallpaperState({ homeDir });
        sendJson(res, 200, { ok: true, ...wallpaperState });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/wallpapers/apply') {
        const body = await readJsonBody(req);
        const outcome = applyWallpaper({
          wallpaperId: body.wallpaperId,
          targetIds: body.targetIds,
          opacity: body.opacity,
          blur: body.blur,
          fit: body.fit,
          homeDir,
          dryRun: Boolean(body.dryRun),
        });
        const wallpaperState = listWallpaperState({ homeDir });
        sendJson(res, 200, { ok: true, outcome, ...wallpaperState });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/wallpapers/revert') {
        const body = await readJsonBody(req);
        const outcome = revertWallpaper({
          targetIds: Array.isArray(body.targetIds) && body.targetIds.length > 0 ? body.targetIds : undefined,
          homeDir,
          dryRun: Boolean(body.dryRun),
        });
        const wallpaperState = listWallpaperState({ homeDir });
        sendJson(res, 200, { ok: true, outcome, ...wallpaperState });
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
      const status =
        err && /Unknown|Unsupported|Invalid|Please select|Empty|exceeds|not found|Missing/i.test(err.message)
          ? err.message.includes('not found')
            ? 404
            : 400
          : 500;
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
