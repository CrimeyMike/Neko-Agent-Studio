import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * Resolve OS-specific app data / config directory while keeping custom test homeDirs isolated.
 */
export function resolveAppDataDir({ homeDir = os.homedir(), platform = process.platform } = {}) {
  const isRealHome =
    path.resolve(homeDir).toLowerCase() === path.resolve(os.homedir()).toLowerCase();

  if (platform === 'win32') {
    if (isRealHome && process.env.APPDATA) {
      return process.env.APPDATA;
    }
    return path.join(homeDir, 'AppData', 'Roaming');
  }
  if (platform === 'darwin') {
    return path.join(homeDir, 'Library', 'Application Support');
  }
  if (isRealHome && process.env.XDG_CONFIG_HOME) {
    return process.env.XDG_CONFIG_HOME;
  }
  return path.join(homeDir, '.config');
}

function displayAppDataPrefix(platform = process.platform) {
  if (platform === 'win32') return '%APPDATA%';
  if (platform === 'darwin') return '~/Library/Application Support';
  return '~/.config';
}

/**
 * Registry of supported Desktop Apps / AI IDEs and Terminal CLI Agents.
 * Every registered agent supports BOTH global and project-level one-click apply.
 *
 * surfaces: array of 'desktop' | 'cli'
 */
export const AGENT_DEFINITIONS = [
  // ── Desktop + CLI Unified Platforms ────────────────────────────────────────
  {
    id: 'antigravity',
    name: 'Antigravity',
    vendor: 'Google',
    surfaces: ['desktop', 'cli'],
    surfaceLabel: {
      zh: '桌面端 App / IDE · CLI',
      en: 'Desktop App / IDE · CLI',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.gemini', 'antigravity')) ||
      exists(path.join(homeDir, '.gemini', 'config')) ||
      exists(path.join(cwd, '.agents')) ||
      exists(path.join(cwd, '.agent')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      const frontmatter = [
        '---',
        'trigger: always_on',
        'description: Neko Agent catgirl persona rule (managed by neko-agent)',
        '---',
      ].join('\n');
      if (scope === 'global') {
        return {
          mode: 'dedicated',
          filePath: path.join(homeDir, '.gemini', 'config', 'rules', 'neko-agent.md'),
          displayPath: '~/.gemini/config/rules/neko-agent.md',
          frontmatter,
        };
      }
      return {
        mode: 'dedicated',
        filePath: path.join(cwd, '.agents', 'rules', 'neko-agent.md'),
        displayPath: './.agents/rules/neko-agent.md',
        frontmatter,
      };
    },
  },
  {
    id: 'claude-code',
    name: 'Claude (Desktop & CLI)',
    vendor: 'Anthropic',
    surfaces: ['desktop', 'cli'],
    surfaceLabel: {
      zh: 'Claude 桌面端 Code · CLI',
      en: 'Claude Desktop Code · CLI',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd, platform }) =>
      exists(path.join(homeDir, '.claude')) ||
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Claude')) ||
      exists(path.join(cwd, 'CLAUDE.md')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.claude', 'CLAUDE.md'),
          displayPath: '~/.claude/CLAUDE.md',
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, 'CLAUDE.md'),
        displayPath: './CLAUDE.md',
      };
    },
  },
  {
    id: 'codex',
    name: 'Codex (App & CLI)',
    vendor: 'OpenAI',
    surfaces: ['desktop', 'cli'],
    surfaceLabel: {
      zh: 'Codex 桌面端 · CLI',
      en: 'Codex Desktop App · CLI',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.codex')) || exists(path.join(cwd, 'AGENTS.md')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.codex', 'AGENTS.md'),
          displayPath: '~/.codex/AGENTS.md',
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, 'AGENTS.md'),
        displayPath: './AGENTS.md',
      };
    },
  },

  // ── Desktop Apps & AI IDEs ─────────────────────────────────────────────────
  {
    id: 'cursor',
    name: 'Cursor',
    vendor: 'Anysphere',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'AI IDE 桌面端',
      en: 'Desktop AI IDE',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd, platform }) =>
      exists(path.join(homeDir, '.cursor')) ||
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Cursor')) ||
      exists(path.join(cwd, '.cursor')) ||
      exists(path.join(cwd, '.cursorrules')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      const frontmatter = [
        '---',
        'description: Neko Agent catgirl persona rule (managed by neko-agent)',
        'alwaysApply: true',
        '---',
      ].join('\n');
      if (scope === 'global') {
        return {
          mode: 'dedicated',
          filePath: path.join(homeDir, '.cursor', 'rules', 'neko-agent.mdc'),
          displayPath: '~/.cursor/rules/neko-agent.mdc',
          frontmatter,
        };
      }
      return {
        mode: 'dedicated',
        filePath: path.join(cwd, '.cursor', 'rules', 'neko-agent.mdc'),
        displayPath: './.cursor/rules/neko-agent.mdc',
        frontmatter,
      };
    },
  },
  {
    id: 'copilot',
    name: 'VS Code / Copilot',
    vendor: 'GitHub',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'VS Code 桌面端',
      en: 'VS Code Desktop',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd, platform }) =>
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Code')) ||
      exists(path.join(homeDir, '.copilot')) ||
      exists(path.join(cwd, '.github', 'copilot-instructions.md')) ||
      exists(path.join(cwd, '.vscode')),
    resolveTarget: ({ scope, homeDir, cwd, platform = process.platform }) => {
      if (scope === 'global') {
        const appData = resolveAppDataDir({ homeDir, platform });
        const prefix = displayAppDataPrefix(platform);
        const frontmatter = [
          '---',
          'applyTo: "**"',
          'description: Neko Agent catgirl persona rule (managed by neko-agent)',
          '---',
        ].join('\n');
        return {
          mode: 'dedicated',
          filePath: path.join(appData, 'Code', 'User', 'prompts', 'neko-agent.instructions.md'),
          displayPath: `${prefix}/Code/User/prompts/neko-agent.instructions.md`,
          frontmatter,
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, '.github', 'copilot-instructions.md'),
        displayPath: './.github/copilot-instructions.md',
      };
    },
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    vendor: 'Codeium',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'AI IDE 桌面端',
      en: 'Desktop AI IDE',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.codeium', 'windsurf')) ||
      exists(path.join(cwd, '.windsurf')) ||
      exists(path.join(cwd, '.windsurfrules')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.codeium', 'windsurf', 'memories', 'global_rules.md'),
          displayPath: '~/.codeium/windsurf/memories/global_rules.md',
        };
      }
      const frontmatter = [
        '---',
        'trigger: always_on',
        'description: Neko Agent catgirl persona rule (managed by neko-agent)',
        '---',
      ].join('\n');
      return {
        mode: 'dedicated',
        filePath: path.join(cwd, '.windsurf', 'rules', 'neko-agent.md'),
        displayPath: './.windsurf/rules/neko-agent.md',
        frontmatter,
      };
    },
  },
  {
    id: 'trae',
    name: 'Trae IDE',
    vendor: 'ByteDance',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'AI IDE 桌面端',
      en: 'Desktop AI IDE',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd, platform }) =>
      exists(path.join(homeDir, '.trae')) ||
      exists(path.join(resolveAppDataDir({ homeDir, platform }), 'Trae')) ||
      exists(path.join(cwd, '.trae')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.trae', 'user_rules.md'),
          displayPath: '~/.trae/user_rules.md',
        };
      }
      return {
        mode: 'dedicated',
        filePath: path.join(cwd, '.trae', 'rules', 'neko-agent.md'),
        displayPath: './.trae/rules/neko-agent.md',
      };
    },
  },
  {
    id: 'kiro',
    name: 'Kiro IDE',
    vendor: 'AWS',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'AI IDE 桌面端',
      en: 'Desktop AI IDE',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.kiro')) || exists(path.join(cwd, '.kiro')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      const frontmatter = [
        '---',
        'inclusion: always',
        'description: Neko Agent catgirl persona rule (managed by neko-agent)',
        '---',
      ].join('\n');
      if (scope === 'global') {
        return {
          mode: 'dedicated',
          filePath: path.join(homeDir, '.kiro', 'steering', 'neko-agent.md'),
          displayPath: '~/.kiro/steering/neko-agent.md',
          frontmatter,
        };
      }
      return {
        mode: 'dedicated',
        filePath: path.join(cwd, '.kiro', 'steering', 'neko-agent.md'),
        displayPath: './.kiro/steering/neko-agent.md',
        frontmatter,
      };
    },
  },
  {
    id: 'zed',
    name: 'Zed',
    vendor: 'Zed Industries',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: '桌面编辑器 Agent',
      en: 'Desktop Editor Agent',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd, platform = process.platform }) => {
      const zedGlobalDir =
        platform === 'win32'
          ? path.join(resolveAppDataDir({ homeDir, platform }), 'Zed')
          : path.join(homeDir, '.config', 'zed');
      return exists(zedGlobalDir) || exists(path.join(cwd, '.rules'));
    },
    resolveTarget: ({ scope, homeDir, cwd, platform = process.platform }) => {
      if (scope === 'global') {
        if (platform === 'win32') {
          const appData = resolveAppDataDir({ homeDir, platform });
          return {
            mode: 'marker',
            filePath: path.join(appData, 'Zed', 'AGENTS.md'),
            displayPath: '%APPDATA%/Zed/AGENTS.md',
          };
        }
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.config', 'zed', 'AGENTS.md'),
          displayPath: '~/.config/zed/AGENTS.md',
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, '.rules'),
        displayPath: './.rules',
      };
    },
  },
  {
    id: 'cline',
    name: 'Cline',
    vendor: 'Cline',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'IDE 桌面插件',
      en: 'Desktop IDE Extension',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(cwd, '.clinerules')) ||
      exists(path.join(homeDir, 'Documents', 'Cline')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'dedicated',
          filePath: path.join(homeDir, 'Documents', 'Cline', 'Rules', 'neko-agent.md'),
          displayPath: '~/Documents/Cline/Rules/neko-agent.md',
        };
      }
      const clinerulesPath = path.join(cwd, '.clinerules');
      if (isFile(clinerulesPath)) {
        return {
          mode: 'marker',
          filePath: clinerulesPath,
          displayPath: './.clinerules',
        };
      }
      return {
        mode: 'dedicated',
        filePath: path.join(clinerulesPath, 'neko-agent.md'),
        displayPath: './.clinerules/neko-agent.md',
      };
    },
  },
  {
    id: 'roo-code',
    name: 'Roo Code',
    vendor: 'Roo',
    surfaces: ['desktop'],
    surfaceLabel: {
      zh: 'IDE 桌面插件',
      en: 'Desktop IDE Extension',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.roo')) ||
      exists(path.join(cwd, '.roo')) ||
      exists(path.join(cwd, '.roorules')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'dedicated',
          filePath: path.join(homeDir, '.roo', 'rules', 'neko-agent.md'),
          displayPath: '~/.roo/rules/neko-agent.md',
        };
      }
      return {
        mode: 'dedicated',
        filePath: path.join(cwd, '.roo', 'rules', 'neko-agent.md'),
        displayPath: './.roo/rules/neko-agent.md',
      };
    },
  },

  // ── Terminal CLI Agents ────────────────────────────────────────────────────
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    vendor: 'Google',
    surfaces: ['cli'],
    surfaceLabel: {
      zh: '终端 CLI',
      en: 'Terminal CLI',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.gemini')) || exists(path.join(cwd, 'GEMINI.md')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.gemini', 'GEMINI.md'),
          displayPath: '~/.gemini/GEMINI.md',
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, 'GEMINI.md'),
        displayPath: './GEMINI.md',
      };
    },
  },
  {
    id: 'opencode',
    name: 'OpenCode CLI',
    vendor: 'OpenCode',
    surfaces: ['cli'],
    surfaceLabel: {
      zh: '终端 CLI',
      en: 'Terminal CLI',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.config', 'opencode')) ||
      exists(path.join(cwd, 'opencode.json')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.config', 'opencode', 'AGENTS.md'),
          displayPath: '~/.config/opencode/AGENTS.md',
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, 'AGENTS.md'),
        displayPath: './AGENTS.md',
      };
    },
  },
  {
    id: 'qwen-code',
    name: 'Qwen Code CLI',
    vendor: 'Alibaba',
    surfaces: ['cli'],
    surfaceLabel: {
      zh: '终端 CLI',
      en: 'Terminal CLI',
    },
    supports: { global: true, project: true },
    detect: ({ homeDir, cwd }) =>
      exists(path.join(homeDir, '.qwen')) || exists(path.join(cwd, 'QWEN.md')),
    resolveTarget: ({ scope, homeDir, cwd }) => {
      if (scope === 'global') {
        return {
          mode: 'marker',
          filePath: path.join(homeDir, '.qwen', 'QWEN.md'),
          displayPath: '~/.qwen/QWEN.md',
        };
      }
      return {
        mode: 'marker',
        filePath: path.join(cwd, 'QWEN.md'),
        displayPath: './QWEN.md',
      };
    },
  },
];

export const AGENT_MAP = Object.fromEntries(AGENT_DEFINITIONS.map((a) => [a.id, a]));
export const AGENT_IDS = AGENT_DEFINITIONS.map((a) => a.id);
export const DESKTOP_AGENT_IDS = AGENT_DEFINITIONS.filter((a) =>
  a.surfaces.includes('desktop'),
).map((a) => a.id);
export const CLI_AGENT_IDS = AGENT_DEFINITIONS.filter((a) =>
  a.surfaces.includes('cli'),
).map((a) => a.id);

function exists(targetPath) {
  try {
    fs.accessSync(targetPath);
    return true;
  } catch {
    return false;
  }
}

function isFile(targetPath) {
  try {
    return fs.statSync(targetPath).isFile();
  } catch {
    return false;
  }
}

/**
 * Detect which AI agents (desktop & CLI) appear to be installed or configured.
 */
export function detectAgents({
  homeDir = os.homedir(),
  cwd = process.cwd(),
  platform = process.platform,
} = {}) {
  return AGENT_DEFINITIONS.map((agent) => ({
    ...agent,
    detected: Boolean(agent.detect({ homeDir, cwd, platform })),
  }));
}

/**
 * Expand requested scopes ('project' | 'global' | 'both') into an array of single scopes.
 */
export function expandScopes(scope = 'global') {
  if (scope === 'both') return ['global', 'project'];
  if (scope === 'global' || scope === 'project') return [scope];
  throw new Error(`Invalid scope "${scope}". Expected "global", "project", or "both".`);
}

/**
 * Resolve and deduplicate file targets for a set of agent IDs and scopes.
 */
export function resolveAgentTargets({
  agentIds = AGENT_IDS,
  scope = 'global',
  homeDir = os.homedir(),
  cwd = process.cwd(),
  platform = process.platform,
} = {}) {
  const scopes = expandScopes(scope);
  const byFilePath = new Map();
  const skipped = [];

  for (const agentId of agentIds) {
    const agent = AGENT_MAP[agentId];
    if (!agent) {
      throw new Error(`Unknown agent "${agentId}". Available agents: ${AGENT_IDS.join(', ')}`);
    }

    let matchedAnyScope = false;
    for (const singleScope of scopes) {
      const target = agent.resolveTarget({ scope: singleScope, homeDir, cwd, platform });
      if (!target) continue;

      matchedAnyScope = true;
      const resolvedPath = path.resolve(target.filePath);
      const dedupeKey = platform === 'win32' ? resolvedPath.toLowerCase() : resolvedPath;

      if (byFilePath.has(dedupeKey)) {
        const existing = byFilePath.get(dedupeKey);
        if (!existing.agentIds.includes(agent.id)) {
          existing.agentIds.push(agent.id);
          existing.agentNames.push(agent.name);
        }
      } else {
        byFilePath.set(dedupeKey, {
          ...target,
          filePath: resolvedPath,
          scope: singleScope,
          agentIds: [agent.id],
          agentNames: [agent.name],
        });
      }
    }

    if (!matchedAnyScope) {
      skipped.push({
        agentId: agent.id,
        agentName: agent.name,
        reason: `Agent "${agent.name}" does not support scope "${scope}"`,
        notes: agent.notes,
      });
    }
  }

  return {
    targets: Array.from(byFilePath.values()),
    skipped,
  };
}
