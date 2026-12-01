import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  AGENT_DEFINITIONS,
  AGENT_IDS,
  detectAgents,
  resolveAgentTargets,
} from './agents.js';
import {
  PACKAGE_VERSION,
  normalizePersonaOptions,
  renderPersonaPrompt,
} from './presets.js';

export const START_MARKER_PREFIX = '<!-- NEKO-AGENT:START';
export const END_MARKER = '<!-- NEKO-AGENT:END -->';

const BLOCK_REGEX = /<!-- NEKO-AGENT:START(?:\s+([\s\S]*?))?\s*-->[\s\S]*?<!-- NEKO-AGENT:END -->/;
const MANAGED_FRONTMATTER_REGEX = /^---\r?\n[\s\S]*?managed by neko-agent[\s\S]*?\r?\n---\r?\n*/;

/**
 * Build the HTML-comment delimited Neko Agent persona block with embedded JSON metadata.
 */
export function buildManagedBlock({
  preset = 'ragdoll',
  lang = 'zh',
  level = 'medium',
  callMe,
  nekoName = '',
  catchphrase = '',
  allowActions = true,
  allowKaomoji = true,
  customNotes = '',
  version = PACKAGE_VERSION,
} = {}) {
  const opts = normalizePersonaOptions({
    preset,
    lang,
    level,
    callMe,
    nekoName,
    catchphrase,
    allowActions,
    allowKaomoji,
    customNotes,
  });

  const metadata = {
    preset: opts.preset,
    lang: opts.lang,
    level: opts.level,
    callMe: opts.callMe,
    ...(opts.nekoName ? { nekoName: opts.nekoName } : {}),
    ...(opts.catchphrase ? { catchphrase: opts.catchphrase } : {}),
    ...(!opts.allowActions ? { allowActions: false } : {}),
    ...(!opts.allowKaomoji ? { allowKaomoji: false } : {}),
    ...(opts.customNotes ? { customNotes: opts.customNotes } : {}),
    version,
  };
  // Ensure the serialized JSON can never accidentally close an HTML comment.
  const serializedMeta = JSON.stringify(metadata).replaceAll('-->', '--\\u003e');
  const body = renderPersonaPrompt(opts);

  return `${START_MARKER_PREFIX} ${serializedMeta} -->\n${body}\n${END_MARKER}`;
}

/**
 * Extract metadata from an existing file if it contains a NEKO-AGENT managed block.
 */
export function parseManagedBlock(content) {
  if (typeof content !== 'string') return null;
  const match = content.match(BLOCK_REGEX);
  if (!match) return null;

  const rawMeta = (match[1] || '').trim();
  let metadata = {};

  if (rawMeta.startsWith('{')) {
    try {
      metadata = JSON.parse(rawMeta);
    } catch {
      metadata = {};
    }
  } else if (rawMeta) {
    // Backwards-compatible key=value parsing if manually edited
    for (const part of rawMeta.split(/\s+/)) {
      const idx = part.indexOf('=');
      if (idx > 0) {
        metadata[part.slice(0, idx)] = part.slice(idx + 1);
      }
    }
  }

  return {
    found: true,
    metadata,
    fullMatch: match[0],
    index: match.index,
  };
}

/**
 * Detect dominant newline style in an existing file so edits preserve line endings.
 */
function detectEol(content) {
  if (typeof content === 'string' && content.includes('\r\n')) {
    return '\r\n';
  }
  return '\n';
}

function normalizeEol(text, eol) {
  return text.replace(/\r?\n/g, eol);
}

/**
 * Compute new file content when installing/updating a target file.
 * Pure string transformation—safe to test and preview in dry-run mode.
 */
export function computeInstalledContent({ existingContent, target, block }) {
  const eol = detectEol(existingContent);
  const normalizedBlock = normalizeEol(block, eol);

  if (existingContent === null || existingContent === undefined) {
    if (target.mode === 'dedicated' && target.frontmatter) {
      const fm = normalizeEol(target.frontmatter, eol);
      return `${fm}${eol}${eol}${normalizedBlock}${eol}`;
    }
    return `${normalizedBlock}${eol}`;
  }

  // File already exists: if it has a managed block, replace in-place.
  if (BLOCK_REGEX.test(existingContent)) {
    // If dedicated mode and existing file is strictly our managed frontmatter + block, refresh frontmatter too.
    if (target.mode === 'dedicated' && target.frontmatter) {
      const stripped = stripManagedBlock(existingContent, { stripManagedFrontmatter: true });
      if (stripped.trim() === '') {
        const fm = normalizeEol(target.frontmatter, eol);
        return `${fm}${eol}${eol}${normalizedBlock}${eol}`;
      }
    }
    const updated = existingContent.replace(BLOCK_REGEX, () => normalizedBlock);
    return updated.endsWith(eol) ? updated : `${updated}${eol}`;
  }

  // Existing file has user content and NO managed block (even if target.mode === 'dedicated').
  // Never clobber user content: safely append our managed block.
  const trimmedEnd = existingContent.replace(/[\r\n]+$/, '');
  if (trimmedEnd.length === 0) {
    if (target.mode === 'dedicated' && target.frontmatter) {
      const fm = normalizeEol(target.frontmatter, eol);
      return `${fm}${eol}${eol}${normalizedBlock}${eol}`;
    }
    return `${normalizedBlock}${eol}`;
  }
  return `${trimmedEnd}${eol}${eol}${normalizedBlock}${eol}`;
}

/**
 * Remove the NEKO-AGENT block (and optionally our managed frontmatter) cleanly.
 */
export function stripManagedBlock(content, { stripManagedFrontmatter = false } = {}) {
  if (typeof content !== 'string') return '';
  const eol = detectEol(content);

  let next = content.replace(BLOCK_REGEX, '');
  if (stripManagedFrontmatter) {
    next = next.replace(MANAGED_FRONTMATTER_REGEX, '');
  }

  // Collapse excess blank lines created around the removed block.
  next = next
    .replace(/(\r?\n){3,}/g, `${eol}${eol}`)
    .replace(/^(\r?\n)+/, '')
    .replace(/(\r?\n)+$/, '');

  return next.length > 0 ? `${next}${eol}` : '';
}

function readFileSafe(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    if (err && err.code === 'ENOENT') return null;
    throw err;
  }
}

/**
 * Clean up empty dedicated rule subdirectories (never touching top-level dirs like ~ or cwd).
 */
function cleanupEmptyRuleDirs(filePath, { stopDirs }) {
  const normalizedStops = new Set(
    stopDirs
      .filter(Boolean)
      .map((dir) => {
        const resolved = path.resolve(dir);
        return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
      }),
  );

  // Only clean directories whose names are clearly dedicated rules folders created by us.
  const safeCleanableDirNames = new Set(['rules', '.clinerules', 'steering', 'prompts']);

  let current = path.dirname(path.resolve(filePath));
  while (true) {
    const key = process.platform === 'win32' ? current.toLowerCase() : current;
    if (normalizedStops.has(key)) break;

    const base = path.basename(current);
    if (!safeCleanableDirNames.has(base)) break;

    try {
      const entries = fs.readdirSync(current);
      if (entries.length > 0) break;
      fs.rmdirSync(current);
      current = path.dirname(current);
    } catch {
      break;
    }
  }
}

/**
 * Install or update the Neko persona across the requested AI agents.
 */
export function installNeko({
  agentIds,
  scope = 'global',
  preset = 'ragdoll',
  lang = 'zh',
  level = 'medium',
  callMe,
  nekoName = '',
  catchphrase = '',
  allowActions = true,
  allowKaomoji = true,
  customNotes = '',
  homeDir = os.homedir(),
  cwd = process.cwd(),
  dryRun = false,
} = {}) {
  const opts = normalizePersonaOptions({
    preset,
    lang,
    level,
    callMe,
    nekoName,
    catchphrase,
    allowActions,
    allowKaomoji,
    customNotes,
  });

  const block = buildManagedBlock(opts);

  const { targets, skipped } = resolveAgentTargets({
    agentIds,
    scope,
    homeDir,
    cwd,
  });

  const results = [];

  for (const target of targets) {
    const existingContent = readFileSafe(target.filePath);
    const nextContent = computeInstalledContent({
      existingContent,
      target,
      block,
    });

    let action;
    if (existingContent === null) {
      action = 'created';
    } else if (existingContent === nextContent) {
      action = 'unchanged';
    } else {
      action = 'updated';
    }

    if (!dryRun && action !== 'unchanged') {
      fs.mkdirSync(path.dirname(target.filePath), { recursive: true });
      fs.writeFileSync(target.filePath, nextContent, 'utf8');
    }

    results.push({
      ...target,
      action,
      dryRun,
    });
  }

  return {
    config: {
      ...opts,
      scope,
    },
    dryRun,
    results,
    skipped,
  };
}

/**
 * Safely uninstall the Neko persona from the requested AI agents without harming user rules.
 */
export function uninstallNeko({
  agentIds = AGENT_IDS,
  scope = 'both',
  homeDir = os.homedir(),
  cwd = process.cwd(),
  dryRun = false,
} = {}) {
  const { targets, skipped } = resolveAgentTargets({
    agentIds,
    scope,
    homeDir,
    cwd,
  });

  const results = [];

  for (const target of targets) {
    const existingContent = readFileSafe(target.filePath);
    if (existingContent === null) {
      results.push({ ...target, action: 'not_found', dryRun });
      continue;
    }

    const parsed = parseManagedBlock(existingContent);
    if (!parsed) {
      results.push({ ...target, action: 'not_installed', dryRun });
      continue;
    }

    const cleaned = stripManagedBlock(existingContent, {
      stripManagedFrontmatter: target.mode === 'dedicated',
    });

    if (cleaned.trim() === '') {
      if (!dryRun) {
        fs.unlinkSync(target.filePath);
        cleanupEmptyRuleDirs(target.filePath, { stopDirs: [homeDir, cwd] });
      }
      results.push({ ...target, action: 'deleted', dryRun });
    } else {
      if (!dryRun) {
        fs.writeFileSync(target.filePath, cleaned, 'utf8');
      }
      results.push({ ...target, action: 'cleaned', dryRun });
    }
  }

  return {
    dryRun,
    results,
    skipped,
  };
}

/**
 * Inspect installation status across every supported AI agent (global & project).
 */
export function inspectStatus({ homeDir = os.homedir(), cwd = process.cwd() } = {}) {
  const detectedList = detectAgents({ homeDir, cwd });
  const detectedMap = new Map(detectedList.map((a) => [a.id, a.detected]));

  return AGENT_DEFINITIONS.map((agent) => {
    const scopes = {};

    for (const singleScope of ['global', 'project']) {
      const target = agent.resolveTarget({ scope: singleScope, homeDir, cwd });
      if (!target) {
        scopes[singleScope] = { supported: false, installed: false };
        continue;
      }

      const content = readFileSafe(target.filePath);
      const parsed = content !== null ? parseManagedBlock(content) : null;

      scopes[singleScope] = {
        supported: true,
        installed: Boolean(parsed),
        filePath: path.resolve(target.filePath),
        displayPath: target.displayPath,
        mode: target.mode,
        metadata: parsed ? parsed.metadata : null,
      };
    }

    return {
      id: agent.id,
      name: agent.name,
      vendor: agent.vendor,
      surfaces: agent.surfaces,
      surfaceLabel: agent.surfaceLabel || null,
      detected: detectedMap.get(agent.id) || false,
      notes: agent.notes || null,
      scopes,
    };
  });
}
