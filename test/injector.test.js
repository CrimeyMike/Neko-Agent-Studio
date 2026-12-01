import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  inspectStatus,
  installNeko,
  parseManagedBlock,
  uninstallNeko,
} from '../src/injector.js';

function makeTempEnv() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'neko-injector-test-'));
  const homeDir = path.join(root, 'home');
  const cwd = path.join(root, 'project');
  fs.mkdirSync(homeDir, { recursive: true });
  fs.mkdirSync(cwd, { recursive: true });
  return { root, homeDir, cwd };
}

test('injects safely into existing user CLAUDE.md, updates idempotently, and restores verbatim on uninstall', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const claudeFile = path.join(cwd, 'CLAUDE.md');
    const originalUserRules = '# My Project Rules\r\n\r\n- Always run tests.\r\n- Keep functions small.\r\n';
    fs.writeFileSync(claudeFile, originalUserRules, 'utf8');

    // 1. Install
    const install1 = installNeko({
      agentIds: ['claude-code'],
      scope: 'project',
      preset: 'ragdoll',
      lang: 'zh',
      level: 'medium',
      callMe: '主人',
      homeDir,
      cwd,
    });
    assert.equal(install1.results[0].action, 'updated');

    const content1 = fs.readFileSync(claudeFile, 'utf8');
    assert.ok(content1.includes('# My Project Rules'));
    assert.ok(content1.includes('软萌布偶猫娘'));
    // Preserves CRLF line endings
    assert.ok(content1.includes('\r\n'));

    // 2. Idempotent re-install
    const install2 = installNeko({
      agentIds: ['claude-code'],
      scope: 'project',
      preset: 'ragdoll',
      lang: 'zh',
      level: 'medium',
      callMe: '主人',
      homeDir,
      cwd,
    });
    assert.equal(install2.results[0].action, 'unchanged');

    // 3. Switch preset in-place (must not duplicate block)
    const install3 = installNeko({
      agentIds: ['claude-code'],
      scope: 'project',
      preset: 'kuudere',
      lang: 'en',
      level: 'light',
      callMe: 'Captain',
      homeDir,
      cwd,
    });
    assert.equal(install3.results[0].action, 'updated');
    const content3 = fs.readFileSync(claudeFile, 'utf8');
    assert.equal((content3.match(/NEKO-AGENT:START/g) || []).length, 1);
    assert.ok(content3.includes('Cool Black Cat'));
    assert.ok(content3.includes('Captain'));

    const parsed = parseManagedBlock(content3);
    assert.equal(parsed.metadata.preset, 'kuudere');
    assert.equal(parsed.metadata.lang, 'en');
    assert.equal(parsed.metadata.level, 'light');
    assert.equal(parsed.metadata.callMe, 'Captain');

    // 4. Uninstall must restore user rules intact
    const removed = uninstallNeko({
      agentIds: ['claude-code'],
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.equal(removed.results[0].action, 'cleaned');

    const afterUninstall = fs.readFileSync(claudeFile, 'utf8');
    assert.equal(afterUninstall, originalUserRules);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('writes dedicated rule files with frontmatter for Antigravity & Cursor and deletes cleanly on uninstall', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const outcome = installNeko({
      agentIds: ['antigravity', 'cursor'],
      scope: 'project',
      preset: 'tabby',
      lang: 'ja',
      level: 'full',
      callMe: '先輩',
      homeDir,
      cwd,
    });

    assert.equal(outcome.results.length, 2);
    assert.ok(outcome.results.every((r) => r.action === 'created'));

    const agyFile = path.join(cwd, '.agents', 'rules', 'neko-agent.md');
    const cursorFile = path.join(cwd, '.cursor', 'rules', 'neko-agent.mdc');
    const agyContent = fs.readFileSync(agyFile, 'utf8');
    const cursorContent = fs.readFileSync(cursorFile, 'utf8');

    assert.ok(agyContent.startsWith('---\ntrigger: always_on\n'));
    assert.ok(agyContent.includes('元気いっぱい茶トラ'));
    assert.ok(agyContent.includes('先輩'));

    assert.ok(cursorContent.startsWith('---\ndescription:'));
    assert.ok(cursorContent.includes('alwaysApply: true'));

    // Status inspection reflects active installations
    const status = inspectStatus({ homeDir, cwd });
    const agyStatus = status.find((s) => s.id === 'antigravity');
    const cursorStatus = status.find((s) => s.id === 'cursor');
    assert.equal(agyStatus.scopes.project.installed, true);
    assert.equal(agyStatus.scopes.project.metadata.preset, 'tabby');
    assert.equal(cursorStatus.scopes.project.installed, true);

    // Uninstall removes dedicated files and empty rules directories
    const uninstall = uninstallNeko({
      agentIds: ['antigravity', 'cursor'],
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.ok(uninstall.results.every((r) => r.action === 'deleted'));
    assert.equal(fs.existsSync(agyFile), false);
    assert.equal(fs.existsSync(cursorFile), false);
    assert.equal(fs.existsSync(path.join(cwd, '.agents', 'rules')), false);
    assert.equal(fs.existsSync(path.join(cwd, '.cursor', 'rules')), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('never clobbers or deletes a user-authored file that shares a dedicated rule filename', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const userFile = path.join(cwd, '.cursor', 'rules', 'neko-agent.mdc');
    fs.mkdirSync(path.dirname(userFile), { recursive: true });
    fs.writeFileSync(userFile, '# Hand-written custom rule\n', 'utf8');

    // Uninstall before install must do nothing
    const preUninstall = uninstallNeko({
      agentIds: ['cursor'],
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.equal(preUninstall.results[0].action, 'not_installed');
    assert.equal(fs.existsSync(userFile), true);

    // Install appends block instead of overwriting
    installNeko({
      agentIds: ['cursor'],
      scope: 'project',
      preset: 'pro',
      lang: 'en',
      homeDir,
      cwd,
    });
    const combined = fs.readFileSync(userFile, 'utf8');
    assert.ok(combined.includes('# Hand-written custom rule'));
    assert.ok(combined.includes('NEKO-AGENT:START'));

    // Uninstall strips only our block and keeps user content
    const postUninstall = uninstallNeko({
      agentIds: ['cursor'],
      scope: 'project',
      homeDir,
      cwd,
    });
    assert.equal(postUninstall.results[0].action, 'cleaned');
    assert.equal(fs.readFileSync(userFile, 'utf8'), '# Hand-written custom rule\n');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('dryRun does not modify disk on install or uninstall', () => {
  const { root, homeDir, cwd } = makeTempEnv();
  try {
    const res = installNeko({
      agentIds: ['claude-code', 'antigravity'],
      scope: 'global',
      preset: 'ragdoll',
      lang: 'zh',
      homeDir,
      cwd,
      dryRun: true,
    });
    assert.equal(res.results.length, 2);
    assert.ok(res.results.every((r) => r.action === 'created'));
    assert.equal(fs.existsSync(path.join(homeDir, '.claude', 'CLAUDE.md')), false);
    assert.equal(
      fs.existsSync(path.join(homeDir, '.gemini', 'config', 'rules', 'neko-agent.md')),
      false,
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
