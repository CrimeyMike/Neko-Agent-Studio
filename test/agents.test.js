import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  AGENT_IDS,
  CLI_AGENT_IDS,
  DESKTOP_AGENT_IDS,
  detectAgents,
  resolveAgentTargets,
} from '../src/agents.js';

function makeTempEnv() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'neko-agent-test-'));
  const homeDir = path.join(root, 'home');
  const cwd = path.join(root, 'project');
  fs.mkdirSync(homeDir, { recursive: true });
  fs.mkdirSync(cwd, { recursive: true });
  return { root, homeDir, cwd };
}

test('detects desktop and CLI agents across homeDir and cwd', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    fs.mkdirSync(path.join(homeDir, '.claude'), { recursive: true });
    fs.mkdirSync(path.join(homeDir, '.gemini', 'antigravity'), { recursive: true });
    fs.mkdirSync(path.join(homeDir, '.qwen'), { recursive: true });
    fs.mkdirSync(path.join(cwd, '.cursor'), { recursive: true });
    fs.mkdirSync(path.join(cwd, '.trae'), { recursive: true });

    const detected = detectAgents({ homeDir, cwd });
    const byId = Object.fromEntries(detected.map((a) => [a.id, a.detected]));

    assert.equal(byId['claude-code'], true);
    assert.equal(byId['antigravity'], true);
    assert.equal(byId['gemini-cli'], true);
    assert.equal(byId['qwen-code'], true);
    assert.equal(byId['cursor'], true);
    assert.equal(byId['trae'], true);
    assert.equal(byId['codex'], false);
    assert.equal(byId['kiro'], false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('deduplicates shared target paths (Codex + OpenCode -> ./AGENTS.md)', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const { targets, skipped } = resolveAgentTargets({
      agentIds: ['codex', 'opencode'],
      scope: 'project',
      homeDir,
      cwd,
    });

    assert.equal(skipped.length, 0);
    assert.equal(targets.length, 1);
    assert.deepEqual(targets[0].agentIds, ['codex', 'opencode']);
    assert.equal(targets[0].displayPath, './AGENTS.md');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('supports global one-click targets for desktop IDEs (Cursor, VS Code Copilot, Trae, Kiro, Zed)', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const { targets, skipped } = resolveAgentTargets({
      agentIds: ['cursor', 'copilot', 'trae', 'kiro', 'zed'],
      scope: 'global',
      homeDir,
      cwd,
      platform: 'win32',
    });

    assert.equal(skipped.length, 0);
    assert.equal(targets.length, 5);

    const byAgent = Object.fromEntries(targets.map((t) => [t.agentIds[0], t]));
    assert.equal(byAgent.cursor.displayPath, '~/.cursor/rules/neko-agent.mdc');
    assert.ok(byAgent.cursor.frontmatter.includes('alwaysApply: true'));

    assert.equal(
      byAgent.copilot.displayPath,
      '%APPDATA%/Code/User/prompts/neko-agent.instructions.md',
    );
    assert.ok(byAgent.copilot.frontmatter.includes('applyTo: "**"'));

    assert.equal(byAgent.trae.displayPath, '~/.trae/user_rules.md');
    assert.equal(byAgent.kiro.displayPath, '~/.kiro/steering/neko-agent.md');
    assert.ok(byAgent.kiro.frontmatter.includes('inclusion: always'));
    assert.equal(byAgent.zed.displayPath, '%APPDATA%/Zed/AGENTS.md');

    // Also verify macOS global paths
    const mac = resolveAgentTargets({
      agentIds: ['copilot', 'zed'],
      scope: 'global',
      homeDir,
      cwd,
      platform: 'darwin',
    });
    const macByAgent = Object.fromEntries(mac.targets.map((t) => [t.agentIds[0], t]));
    assert.equal(
      macByAgent.copilot.displayPath,
      '~/Library/Application Support/Code/User/prompts/neko-agent.instructions.md',
    );
    assert.equal(macByAgent.zed.displayPath, '~/.config/zed/AGENTS.md');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('adapts Cline project target automatically for file vs directory .clinerules', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const first = resolveAgentTargets({
      agentIds: ['cline'],
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.equal(first.targets[0].mode, 'dedicated');
    assert.equal(first.targets[0].displayPath, './.clinerules/neko-agent.md');

    fs.writeFileSync(path.join(cwd, '.clinerules'), '# existing rules\n', 'utf8');
    const second = resolveAgentTargets({
      agentIds: ['cline'],
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.equal(second.targets[0].mode, 'marker');
    assert.equal(second.targets[0].displayPath, './.clinerules');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('supports all 14 desktop and CLI agents in both global and project scopes', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    assert.equal(AGENT_IDS.length, 14);
    assert.ok(DESKTOP_AGENT_IDS.includes('cursor'));
    assert.ok(DESKTOP_AGENT_IDS.includes('antigravity'));
    assert.ok(CLI_AGENT_IDS.includes('gemini-cli'));
    assert.ok(CLI_AGENT_IDS.includes('qwen-code'));

    const globalRes = resolveAgentTargets({
      agentIds: AGENT_IDS,
      scope: 'global',
      homeDir,
      cwd,
    });
    assert.equal(globalRes.skipped.length, 0);
    assert.equal(globalRes.targets.length, 14);

    const projectRes = resolveAgentTargets({
      agentIds: AGENT_IDS,
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.equal(projectRes.skipped.length, 0);
    // 14 agents, 13 unique project files (Codex + OpenCode share ./AGENTS.md)
    assert.equal(projectRes.targets.length, 13);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
