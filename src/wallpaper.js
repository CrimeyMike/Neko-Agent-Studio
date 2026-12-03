import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { resolveAppDataDir } from './agents.js';

export const MAX_WALLPAPER_BYTES = 15 * 1024 * 1024; // 15 MB

const ALLOWED_IMAGE_TYPES = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const EXT_TO_MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

export const WALLPAPER_FIT_MODES = ['cover', 'character-right', 'contain'];

const WALLPAPER_BLOCK_START = '# NEKO-AGENT-WALLPAPER:START';
const WALLPAPER_BLOCK_END = '# NEKO-AGENT-WALLPAPER:END';
const WALLPAPER_BLOCK_REGEX = /# NEKO-AGENT-WALLPAPER:START[\s\S]*?# NEKO-AGENT-WALLPAPER:END/;

function exists(targetPath) {
  try {
    fs.accessSync(targetPath);
    return true;
  } catch {
    return false;
  }
}

export function resolveLocalAppDataDir({ homeDir = os.homedir(), platform = process.platform } = {}) {
  const isRealHome =
    path.resolve(homeDir).toLowerCase() === path.resolve(os.homedir()).toLowerCase();
  if (platform === 'win32') {
    if (isRealHome && process.env.LOCALAPPDATA) {
      return process.env.LOCALAPPDATA;
    }
    return path.join(homeDir, 'AppData', 'Local');
  }
  return resolveAppDataDir({ homeDir, platform });
}

export function getWallpaperStoreDir(homeDir = os.homedir()) {
  return path.join(homeDir, '.neko-agent', 'wallpapers');
}

export function getWallpaperStatePath(homeDir = os.homedir()) {
  return path.join(homeDir, '.neko-agent', 'wallpaper-state.json');
}

export function getWallpaperBackupDir(homeDir = os.homedir()) {
  return path.join(homeDir, '.neko-agent', 'backups');
}

export function getWallpaperStylePath(homeDir = os.homedir()) {
  return path.join(homeDir, '.neko-agent', 'styles', 'neko-wallpaper.css');
}

/**
 * Verify binary image magic bytes to ensure uploaded data is genuinely a PNG/JPEG/WEBP/GIF image.
 */
export function detectImageMimeFromBytes(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return 'image/png';
  }
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  // GIF: GIF87a / GIF89a
  const head4 = buffer.subarray(0, 4).toString('ascii');
  if (head4 === 'GIF8') {
    return 'image/gif';
  }
  // WEBP: RIFF....WEBP
  if (head4 === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') {
    return 'image/webp';
  }
  return null;
}

/**
 * Strip JSONC single-line comments, block comments, and trailing commas without corrupting URLs inside strings.
 */
export function stripJsonCommentsAndTrailingCommas(text) {
  let out = '';
  let inString = false;
  let quoteChar = '';
  let escaped = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === quoteChar) {
        inString = false;
      }
      continue;
    }

    if (ch === '"' || ch === "'") {
      inString = true;
      quoteChar = ch;
      out += ch;
      continue;
    }

    // Single-line comment
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < text.length && text[i] !== '\n') i += 1;
      if (i < text.length && text[i] === '\n') out += '\n';
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i += 1;
      continue;
    }

    out += ch;
  }

  // Remove trailing commas before } or ]
  return out.replace(/,\s*([}\]])/g, '$1');
}

function readJsoncFile(filePath, fallback = {}) {
  if (!exists(filePath)) return fallback;
  const raw = fs.readFileSync(filePath, 'utf8');
  if (!raw.trim()) return fallback;
  const stripped = stripJsonCommentsAndTrailingCommas(raw);
  return JSON.parse(stripped);
}

function readStateFile(homeDir = os.homedir()) {
  const statePath = getWallpaperStatePath(homeDir);
  try {
    if (!exists(statePath)) return { studio: null, catalog: {} };
    const parsed = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    return {
      studio: parsed.studio || null,
      catalog: parsed.catalog && typeof parsed.catalog === 'object' ? parsed.catalog : {},
    };
  } catch {
    return { studio: null, catalog: {} };
  }
}

function writeStateFile(stateData, homeDir = os.homedir()) {
  const statePath = getWallpaperStatePath(homeDir);
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
  fs.writeFileSync(statePath, `${JSON.stringify(stateData, null, 2)}\n`, 'utf8');
}

function backupOnce(filePath, targetId, homeDir) {
  if (!exists(filePath)) return;
  const backupDir = getWallpaperBackupDir(homeDir);
  const backupPath = path.join(backupDir, `${targetId}.original.bak`);
  if (!exists(backupPath)) {
    fs.mkdirSync(backupDir, { recursive: true });
    fs.copyFileSync(filePath, backupPath);
  }
}

function resolveWindowsTerminalSettingsPath({ homeDir, platform }) {
  if (platform !== 'win32') return null;
  const localAppData = resolveLocalAppDataDir({ homeDir, platform });
  const candidates = [
    path.join(
      localAppData,
      'Packages',
      'Microsoft.WindowsTerminal_8wekyb3d8bbwe',
      'LocalState',
      'settings.json',
    ),
    path.join(
      localAppData,
      'Packages',
      'Microsoft.WindowsTerminalPreview_8wekyb3d8bbwe',
      'LocalState',
      'settings.json',
    ),
    path.join(localAppData, 'Microsoft', 'WindowsTerminal', 'settings.json'),
  ];
  for (const p of candidates) {
    if (exists(p)) return p;
  }
  return candidates[0];
}

function resolveIdeSettingsPath(appNames, { homeDir, platform }) {
  const appData = resolveAppDataDir({ homeDir, platform });
  for (const name of appNames) {
    const candidate = path.join(appData, name, 'User', 'settings.json');
    if (exists(candidate) || exists(path.join(appData, name, 'User'))) {
      return {
        filePath: candidate,
        displayPath: `${platform === 'win32' ? '%APPDATA%' : platform === 'darwin' ? '~/Library/Application Support' : '~/.config'}/${name}/User/settings.json`,
      };
    }
  }
  const primary = appNames[0];
  return {
    filePath: path.join(appData, primary, 'User', 'settings.json'),
    displayPath: `${platform === 'win32' ? '%APPDATA%' : platform === 'darwin' ? '~/Library/Application Support' : '~/.config'}/${primary}/User/settings.json`,
  };
}

function normalizeWallpaperOptions({ opacity = 0.24, blur = 0, fit = 'cover' } = {}) {
  const numOpacity = Number(opacity);
  const safeOpacity = Number.isFinite(numOpacity)
    ? Math.max(0.05, Math.min(0.65, Number(numOpacity.toFixed(2))))
    : 0.24;

  const numBlur = Number(blur);
  const safeBlur = Number.isFinite(numBlur)
    ? Math.max(0, Math.min(20, Math.round(numBlur)))
    : 0;

  const safeFit = WALLPAPER_FIT_MODES.includes(fit) ? fit : 'cover';

  return {
    opacity: safeOpacity,
    blur: safeBlur,
    fit: safeFit,
  };
}

function mapFitToCss(fit) {
  if (fit === 'character-right') {
    return {
      size: 'contain',
      position: 'right bottom',
      wtStretch: 'uniform',
      wtAlign: 'bottomRight',
      kittyLayout: 'scaled',
      ghosttyFit: 'contain',
    };
  }
  if (fit === 'contain') {
    return {
      size: 'contain',
      position: 'center',
      wtStretch: 'uniform',
      wtAlign: 'center',
      kittyLayout: 'scaled',
      ghosttyFit: 'contain',
    };
  }
  return {
    size: 'cover',
    position: 'center',
    wtStretch: 'uniformToFill',
    wtAlign: 'center',
    kittyLayout: 'cscaled',
    ghosttyFit: 'cover',
  };
}

/**
 * Supported client targets for custom background wallpapers.
 */
export const WALLPAPER_TARGETS = [
  {
    id: 'neko-studio',
    name: 'Neko Agent Studio',
    category: 'studio',
    mode: 'native',
    modeLabel: { zh: '原生即刻生效', en: 'Instant Native' },
    detect: () => true,
    resolvePath: ({ homeDir }) => ({
      filePath: getWallpaperStatePath(homeDir),
      displayPath: '~/.neko-agent/wallpaper-state.json',
    }),
  },
  {
    id: 'antigravity-ide',
    name: 'Antigravity IDE',
    category: 'ide',
    mode: 'extension',
    extensionId: 'shalldie.background',
    modeLabel: { zh: '官方 settings.json (需 Background 扩展)', en: 'settings.json (Background ext)' },
    detect: ({ homeDir, platform }) => {
      const appData = resolveAppDataDir({ homeDir, platform });
      return (
        exists(path.join(appData, 'Antigravity')) ||
        exists(path.join(appData, 'Antigravity IDE')) ||
        exists(path.join(homeDir, '.gemini', 'antigravity'))
      );
    },
    resolvePath: ({ homeDir, platform }) =>
      resolveIdeSettingsPath(['Antigravity', 'Antigravity IDE'], { homeDir, platform }),
  },
  {
    id: 'windows-terminal',
    name: 'Windows Terminal (CLI)',
    category: 'terminal',
    mode: 'native',
    modeLabel: { zh: '微软官方原生 · 立即生效', en: 'Native Official · Instant' },
    detect: ({ homeDir, platform }) => {
      if (platform !== 'win32') return false;
      const p = resolveWindowsTerminalSettingsPath({ homeDir, platform });
      return Boolean(p && exists(p));
    },
    resolvePath: ({ homeDir, platform }) => {
      if (platform !== 'win32') return null;
      const filePath = resolveWindowsTerminalSettingsPath({ homeDir, platform });
      return {
        filePath,
        displayPath: '%LOCALAPPDATA%/.../WindowsTerminal/.../settings.json',
      };
    },
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'ide',
    mode: 'extension',
    extensionId: 'shalldie.background',
    modeLabel: { zh: '官方 settings.json (需 Background 扩展)', en: 'settings.json (Background ext)' },
    detect: ({ homeDir, platform }) =>
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Code')),
    resolvePath: ({ homeDir, platform }) =>
      resolveIdeSettingsPath(['Code'], { homeDir, platform }),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'ide',
    mode: 'extension',
    extensionId: 'shalldie.background',
    modeLabel: { zh: '官方 settings.json (需 Background 扩展)', en: 'settings.json (Background ext)' },
    detect: ({ homeDir, platform }) =>
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Cursor')) ||
      exists(path.join(homeDir, '.cursor')),
    resolvePath: ({ homeDir, platform }) =>
      resolveIdeSettingsPath(['Cursor'], { homeDir, platform }),
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    category: 'ide',
    mode: 'extension',
    extensionId: 'shalldie.background',
    modeLabel: { zh: '官方 settings.json (需 Background 扩展)', en: 'settings.json (Background ext)' },
    detect: ({ homeDir, platform }) =>
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Windsurf')) ||
      exists(path.join(homeDir, '.codeium', 'windsurf')),
    resolvePath: ({ homeDir, platform }) =>
      resolveIdeSettingsPath(['Windsurf'], { homeDir, platform }),
  },
  {
    id: 'trae',
    name: 'Trae IDE',
    category: 'ide',
    mode: 'extension',
    extensionId: 'shalldie.background',
    modeLabel: { zh: '官方 settings.json (需 Background 扩展)', en: 'settings.json (Background ext)' },
    detect: ({ homeDir, platform }) =>
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Trae')) ||
      exists(path.join(homeDir, '.trae')),
    resolvePath: ({ homeDir, platform }) =>
      resolveIdeSettingsPath(['Trae'], { homeDir, platform }),
  },
  {
    id: 'kiro',
    name: 'Kiro IDE',
    category: 'ide',
    mode: 'extension',
    extensionId: 'shalldie.background',
    modeLabel: { zh: '官方 settings.json (需 Background 扩展)', en: 'settings.json (Background ext)' },
    detect: ({ homeDir, platform }) =>
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Kiro')) ||
      exists(path.join(homeDir, '.kiro')),
    resolvePath: ({ homeDir, platform }) =>
      resolveIdeSettingsPath(['Kiro'], { homeDir, platform }),
  },
  {
    id: 'kitty',
    name: 'Kitty Terminal (CLI)',
    category: 'terminal',
    mode: 'native',
    modeLabel: { zh: '官方原生配置 · 免插件', en: 'Native Config · Zero Plugins' },
    detect: ({ homeDir }) => exists(path.join(homeDir, '.config', 'kitty')),
    resolvePath: ({ homeDir }) => ({
      filePath: path.join(homeDir, '.config', 'kitty', 'kitty.conf'),
      displayPath: '~/.config/kitty/kitty.conf',
    }),
  },
  {
    id: 'ghostty',
    name: 'Ghostty Terminal (CLI)',
    category: 'terminal',
    mode: 'native',
    modeLabel: { zh: '官方原生配置 · 免插件', en: 'Native Config · Zero Plugins' },
    detect: ({ homeDir }) => exists(path.join(homeDir, '.config', 'ghostty')),
    resolvePath: ({ homeDir }) => ({
      filePath: path.join(homeDir, '.config', 'ghostty', 'config'),
      displayPath: '~/.config/ghostty/config',
    }),
  },
];

export const WALLPAPER_TARGET_MAP = Object.fromEntries(
  WALLPAPER_TARGETS.map((t) => [t.id, t]),
);

/**
 * Save a user-uploaded image buffer securely into ~/.neko-agent/wallpapers/.
 */
export function saveUploadedWallpaper({
  filename = 'wallpaper.png',
  mimeType = '',
  buffer,
  homeDir = os.homedir(),
} = {}) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error('Empty image upload.');
  }
  if (buffer.length > MAX_WALLPAPER_BYTES) {
    throw new Error('Image exceeds maximum size of 15 MB.');
  }

  const detectedMime = detectImageMimeFromBytes(buffer);
  const resolvedMime = detectedMime || (ALLOWED_IMAGE_TYPES[mimeType.toLowerCase()] ? mimeType.toLowerCase() : null);
  if (!resolvedMime || !ALLOWED_IMAGE_TYPES[resolvedMime]) {
    throw new Error('Unsupported image format. Please upload PNG, JPG, WEBP, or GIF.');
  }

  const ext = ALLOWED_IMAGE_TYPES[resolvedMime];
  const baseLabel = path.basename(String(filename || 'wallpaper')).replace(/[\r\n<>:"/\\|?*]/g, '').trim() || `wallpaper${ext}`;
  const id = `wp-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;

  const storeDir = getWallpaperStoreDir(homeDir);
  fs.mkdirSync(storeDir, { recursive: true });
  const filePath = path.join(storeDir, id);
  fs.writeFileSync(filePath, buffer);

  const stateData = readStateFile(homeDir);
  stateData.catalog[id] = {
    id,
    label: baseLabel.slice(0, 64),
    mimeType: resolvedMime,
    size: buffer.length,
    createdAt: new Date().toISOString(),
  };
  writeStateFile(stateData, homeDir);

  return {
    ...stateData.catalog[id],
    filePath,
    url: `/api/wallpapers/file/${encodeURIComponent(id)}`,
  };
}

/**
 * Validate wallpaper ID against path traversal and resolve its file path & MIME type.
 */
export function resolveWallpaperFile({ id, homeDir = os.homedir() } = {}) {
  if (typeof id !== 'string' || !/^wp-[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp|gif)$/.test(id)) {
    throw new Error('Invalid wallpaper ID.');
  }
  const filePath = path.join(getWallpaperStoreDir(homeDir), id);
  if (!exists(filePath)) {
    throw new Error('Wallpaper not found.');
  }
  const ext = path.extname(id).toLowerCase();
  return {
    id,
    filePath,
    mimeType: EXT_TO_MIME[ext] || 'application/octet-stream',
  };
}

/**
 * Delete a stored wallpaper file and clean studio state if it was active.
 */
export function deleteWallpaper({ id, homeDir = os.homedir() } = {}) {
  const resolved = resolveWallpaperFile({ id, homeDir });
  fs.unlinkSync(resolved.filePath);

  const stateData = readStateFile(homeDir);
  delete stateData.catalog[id];
  if (stateData.studio && stateData.studio.wallpaperId === id) {
    stateData.studio = null;
  }
  writeStateFile(stateData, homeDir);
  return { deleted: true, id };
}

/**
 * List uploaded wallpapers, active Studio wallpaper config, and detected client targets.
 */
export function listWallpaperState({
  homeDir = os.homedir(),
  platform = process.platform,
} = {}) {
  const storeDir = getWallpaperStoreDir(homeDir);
  const stateData = readStateFile(homeDir);

  const wallpapers = [];
  if (exists(storeDir)) {
    for (const entry of fs.readdirSync(storeDir)) {
      if (!/^wp-[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp|gif)$/.test(entry)) continue;
      const fullPath = path.join(storeDir, entry);
      const stat = fs.statSync(fullPath);
      if (!stat.isFile()) continue;
      const meta = stateData.catalog[entry] || {};
      wallpapers.push({
        id: entry,
        label: meta.label || entry,
        mimeType: meta.mimeType || EXT_TO_MIME[path.extname(entry).toLowerCase()] || 'image/png',
        size: stat.size,
        createdAt: meta.createdAt || stat.mtime.toISOString(),
        url: `/api/wallpapers/file/${encodeURIComponent(entry)}`,
      });
    }
  }
  wallpapers.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  // Verify studio active wallpaper still exists
  let studioConfig = stateData.studio;
  if (studioConfig && !wallpapers.some((w) => w.id === studioConfig.wallpaperId)) {
    studioConfig = null;
  }

  const targets = WALLPAPER_TARGETS.map((target) => {
    const resolved = target.resolvePath({ homeDir, platform });
    const detected = Boolean(target.detect({ homeDir, platform }));
    let active = false;

    if (target.id === 'neko-studio') {
      active = Boolean(studioConfig);
    } else if (resolved && exists(resolved.filePath)) {
      try {
        const raw = fs.readFileSync(resolved.filePath, 'utf8');
        if (target.category === 'ide') {
          const json = readJsoncFile(resolved.filePath, {});
          const imgs = json?.['background.fullscreen']?.images || [];
          active =
            Boolean(json?.['background.enabled']) &&
            imgs.some((u) => String(u).includes('.neko-agent/wallpapers/'));
        } else if (target.id === 'windows-terminal') {
          const json = readJsoncFile(resolved.filePath, {});
          const img = json?.profiles?.defaults?.backgroundImage || '';
          active = String(img).replace(/\\/g, '/').includes('.neko-agent/wallpapers/');
        } else {
          active = WALLPAPER_BLOCK_REGEX.test(raw);
        }
      } catch {
        active = false;
      }
    }

    return {
      id: target.id,
      name: target.name,
      category: target.category,
      mode: target.mode,
      extensionId: target.extensionId || null,
      modeLabel: target.modeLabel,
      supported: Boolean(resolved),
      detected,
      active,
      displayPath: resolved ? resolved.displayPath : null,
    };
  }).filter((t) => t.supported);

  return {
    wallpapers,
    studio: studioConfig
      ? {
          ...studioConfig,
          url: `/api/wallpapers/file/${encodeURIComponent(studioConfig.wallpaperId)}`,
        }
      : null,
    targets,
  };
}

function writeHelperCss({ fileUrl, opacity, blur, fit, homeDir }) {
  const cssMap = mapFitToCss(fit);
  const cssPath = getWallpaperStylePath(homeDir);
  fs.mkdirSync(path.dirname(cssPath), { recursive: true });
  const css = [
    '/* Managed by Neko Agent Studio (Custom Client Wallpaper) */',
    'body::before {',
    '  content: "";',
    '  position: fixed;',
    '  inset: 0;',
    `  background-image: url("${fileUrl}");`,
    `  background-size: ${cssMap.size};`,
    `  background-position: ${cssMap.position};`,
    '  background-repeat: no-repeat;',
    `  opacity: ${opacity};`,
    ...(blur > 0 ? [`  filter: blur(${blur}px);`] : []),
    '  pointer-events: none;',
    '  z-index: 99999;',
    '}',
    '',
  ].join('\n');
  fs.writeFileSync(cssPath, css, 'utf8');
  return cssPath;
}

function upsertCommentBlock(existingText, block) {
  if (WALLPAPER_BLOCK_REGEX.test(existingText)) {
    return existingText.replace(WALLPAPER_BLOCK_REGEX, () => block);
  }
  const trimmed = existingText.replace(/[\r\n]+$/, '');
  return trimmed ? `${trimmed}\n\n${block}\n` : `${block}\n`;
}

function removeCommentBlock(existingText) {
  const next = existingText
    .replace(WALLPAPER_BLOCK_REGEX, '')
    .replace(/(\r?\n){3,}/g, '\n\n')
    .replace(/^(\r?\n)+/, '')
    .replace(/(\r?\n)+$/, '');
  return next ? `${next}\n` : '';
}

/**
 * Apply a saved wallpaper to one or more client targets safely.
 */
export function applyWallpaper({
  wallpaperId,
  targetIds = ['neko-studio'],
  opacity = 0.24,
  blur = 0,
  fit = 'cover',
  homeDir = os.homedir(),
  platform = process.platform,
  dryRun = false,
} = {}) {
  const wallpaper = resolveWallpaperFile({ id: wallpaperId, homeDir });
  const opts = normalizeWallpaperOptions({ opacity, blur, fit });
  const cssMap = mapFitToCss(opts.fit);
  const fileUrl = pathToFileURL(wallpaper.filePath).href;

  if (!Array.isArray(targetIds) || targetIds.length === 0) {
    throw new Error('Please select at least one target client.');
  }

  let cssHelperWritten = false;
  const results = [];

  for (const id of targetIds) {
    const target = WALLPAPER_TARGET_MAP[id];
    if (!target) {
      throw new Error(`Unknown wallpaper target "${id}".`);
    }
    const resolved = target.resolvePath({ homeDir, platform });
    if (!resolved) {
      results.push({ id, name: target.name, action: 'skipped', reason: 'Not supported on this OS' });
      continue;
    }

    if (id === 'neko-studio') {
      if (!dryRun) {
        const stateData = readStateFile(homeDir);
        stateData.studio = {
          wallpaperId: wallpaper.id,
          ...opts,
          updatedAt: new Date().toISOString(),
        };
        writeStateFile(stateData, homeDir);
      }
      results.push({
        id,
        name: target.name,
        mode: target.mode,
        action: 'updated',
        displayPath: resolved.displayPath,
      });
      continue;
    }

    if (id === 'windows-terminal') {
      if (!dryRun) {
        backupOnce(resolved.filePath, id, homeDir);
        const json = readJsoncFile(resolved.filePath, {});
        if (!json.profiles || typeof json.profiles !== 'object') json.profiles = {};
        if (!json.profiles.defaults || typeof json.profiles.defaults !== 'object') {
          json.profiles.defaults = {};
        }
        json.profiles.defaults.backgroundImage = wallpaper.filePath;
        json.profiles.defaults.backgroundImageOpacity = opts.opacity;
        json.profiles.defaults.backgroundImageStretchMode = cssMap.wtStretch;
        json.profiles.defaults.backgroundImageAlignment = cssMap.wtAlign;

        fs.mkdirSync(path.dirname(resolved.filePath), { recursive: true });
        fs.writeFileSync(resolved.filePath, `${JSON.stringify(json, null, 2)}\n`, 'utf8');
      }
      results.push({
        id,
        name: target.name,
        mode: target.mode,
        action: 'updated',
        displayPath: resolved.displayPath,
      });
      continue;
    }

    if (target.category === 'ide') {
      if (!dryRun) {
        backupOnce(resolved.filePath, id, homeDir);
        const json = readJsoncFile(resolved.filePath, {});
        // shalldie.background fullscreen opacity controls workbench foreground opacity (higher = subtler wallpaper)
        const ideWorkbenchOpacity = Number(Math.max(0.55, Math.min(0.96, 1 - opts.opacity)).toFixed(2));
        json['background.enabled'] = true;
        json['background.fullscreen'] = {
          images: [fileUrl],
          opacity: ideWorkbenchOpacity,
          size: cssMap.size,
          position: cssMap.position,
          interval: 0,
          random: false,
        };
        fs.mkdirSync(path.dirname(resolved.filePath), { recursive: true });
        fs.writeFileSync(resolved.filePath, `${JSON.stringify(json, null, 2)}\n`, 'utf8');

        if (!cssHelperWritten) {
          writeHelperCss({ fileUrl, ...opts, homeDir });
          cssHelperWritten = true;
        }
      }
      results.push({
        id,
        name: target.name,
        mode: target.mode,
        extensionId: target.extensionId,
        action: 'updated',
        displayPath: resolved.displayPath,
      });
      continue;
    }

    if (id === 'kitty' || id === 'ghostty') {
      const normalizedImgPath = wallpaper.filePath.replace(/\\/g, '/');
      const block =
        id === 'kitty'
          ? [
              WALLPAPER_BLOCK_START,
              `background_image ${normalizedImgPath}`,
              `background_image_layout ${cssMap.kittyLayout}`,
              `background_tint ${Number((1 - opts.opacity).toFixed(2))}`,
              WALLPAPER_BLOCK_END,
            ].join('\n')
          : [
              WALLPAPER_BLOCK_START,
              `background-image = ${normalizedImgPath}`,
              `background-image-opacity = ${opts.opacity}`,
              `background-image-fit = ${cssMap.ghosttyFit}`,
              WALLPAPER_BLOCK_END,
            ].join('\n');

      if (!dryRun) {
        const existing = exists(resolved.filePath) ? fs.readFileSync(resolved.filePath, 'utf8') : '';
        const next = upsertCommentBlock(existing, block);
        fs.mkdirSync(path.dirname(resolved.filePath), { recursive: true });
        fs.writeFileSync(resolved.filePath, next, 'utf8');
      }
      results.push({
        id,
        name: target.name,
        mode: target.mode,
        action: 'updated',
        displayPath: resolved.displayPath,
      });
    }
  }

  return {
    dryRun,
    wallpaperId: wallpaper.id,
    config: opts,
    results,
  };
}

/**
 * Cleanly revert custom wallpaper settings across selected targets without harming other user settings.
 */
export function revertWallpaper({
  targetIds = WALLPAPER_TARGETS.map((t) => t.id),
  homeDir = os.homedir(),
  platform = process.platform,
  dryRun = false,
} = {}) {
  const results = [];

  for (const id of targetIds) {
    const target = WALLPAPER_TARGET_MAP[id];
    if (!target) continue;
    const resolved = target.resolvePath({ homeDir, platform });
    if (!resolved) continue;

    if (id === 'neko-studio') {
      const stateData = readStateFile(homeDir);
      if (!stateData.studio) continue;
      if (!dryRun) {
        stateData.studio = null;
        writeStateFile(stateData, homeDir);
      }
      results.push({ id, name: target.name, action: 'reverted', displayPath: resolved.displayPath });
      continue;
    }

    if (!exists(resolved.filePath)) continue;

    if (id === 'windows-terminal') {
      const json = readJsoncFile(resolved.filePath, {});
      const defaults = json?.profiles?.defaults;
      if (!defaults || !String(defaults.backgroundImage || '').replace(/\\/g, '/').includes('.neko-agent/wallpapers/')) {
        continue;
      }
      if (!dryRun) {
        delete defaults.backgroundImage;
        delete defaults.backgroundImageOpacity;
        delete defaults.backgroundImageStretchMode;
        delete defaults.backgroundImageAlignment;
        fs.writeFileSync(resolved.filePath, `${JSON.stringify(json, null, 2)}\n`, 'utf8');
      }
      results.push({ id, name: target.name, action: 'reverted', displayPath: resolved.displayPath });
      continue;
    }

    if (target.category === 'ide') {
      const json = readJsoncFile(resolved.filePath, {});
      const imgs = json?.['background.fullscreen']?.images || [];
      if (!imgs.some((u) => String(u).includes('.neko-agent/wallpapers/'))) {
        continue;
      }
      if (!dryRun) {
        delete json['background.enabled'];
        delete json['background.fullscreen'];
        fs.writeFileSync(resolved.filePath, `${JSON.stringify(json, null, 2)}\n`, 'utf8');
      }
      results.push({ id, name: target.name, action: 'reverted', displayPath: resolved.displayPath });
      continue;
    }

    if (id === 'kitty' || id === 'ghostty') {
      const raw = fs.readFileSync(resolved.filePath, 'utf8');
      if (!WALLPAPER_BLOCK_REGEX.test(raw)) continue;
      if (!dryRun) {
        const cleaned = removeCommentBlock(raw);
        fs.writeFileSync(resolved.filePath, cleaned, 'utf8');
      }
      results.push({ id, name: target.name, action: 'reverted', displayPath: resolved.displayPath });
    }
  }

  return { dryRun, results };
}
