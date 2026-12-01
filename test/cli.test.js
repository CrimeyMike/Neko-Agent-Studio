import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN_PATH = path.resolve(__dirname, '../bin/neko-agent.js');

function runBin(args) {
  return execFileSync(process.execPath, [BIN_PATH, ...args], {
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
}

test('CLI end-to-end flow: preview, dry-run, install, status --json, uninstall', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'neko-cli-e2e-'));
  const homeDir = path.join(root, 'home');
  const cwd = path.join(root, 'project');
  fs.mkdirSync(homeDir, { recursive: true });
  fs.mkdirSync(cwd, { recursive: true });

  try {
    // --version
    const versionOut = runBin(['--version']).trim();
    assert.match(versionOut, /^\d+\.\d+\.\d+$/);

    // presets --json
    const presetsJson = JSON.parse(runBin(['presets', '--json']));
    assert.equal(presetsJson.length, 5);

    // agents --json
    const agentsJson = JSON.parse(
      runBin(['agents', '--json', '--home', homeDir, '--cwd', cwd]),
    );
    assert.equal(agentsJson.length, 14);

    // desktop-only one-click apply
    const desktopOut = runBin([
      'on',
      '--agents',
      'desktop',
      '--scope',
      'global',
      '--preset',
      'ragdoll',
      '--lang',
      'zh',
      '--yes',
      '--home',
      homeDir,
      '--cwd',
      cwd,
      '--ui-lang',
      'zh',
    ]);
    assert.ok(desktopOut.includes('Cursor'));
    assert.ok(desktopOut.includes('Antigravity'));
    assert.equal(fs.existsSync(path.join(homeDir, '.cursor', 'rules', 'neko-agent.mdc')), true);
    assert.equal(fs.existsSync(path.join(homeDir, '.gemini', 'GEMINI.md')), false);

    // cli-only one-click apply
    const cliOut = runBin([
      'on',
      '--agents',
      'cli',
      '--scope',
      'global',
      '--preset',
      'pro',
      '--lang',
      'zh',
      '--yes',
      '--home',
      homeDir,
      '--cwd',
      cwd,
      '--ui-lang',
      'zh',
    ]);
    assert.ok(cliOut.includes('Gemini CLI'));
    assert.ok(cliOut.includes('Qwen Code CLI'));
    assert.equal(fs.existsSync(path.join(homeDir, '.gemini', 'GEMINI.md')), true);
    assert.equal(fs.existsSync(path.join(homeDir, '.qwen', 'QWEN.md')), true);

    // clean up before full both-scope check
    runBin(['off', '--agents', 'all', '--scope', 'both', '--yes', '--home', homeDir, '--cwd', cwd]);

    // preview
    const previewOut = runBin([
      'preview',
      '--preset',
      'calico',
      '--lang',
      'zh',
      '--level',
      'full',
      '--call-me',
      '欧尼酱',
      '--ui-lang',
      'zh',
    ]);
    assert.ok(previewOut.includes('傲娇三花猫娘'));
    assert.ok(previewOut.includes('欧尼酱'));

    // dry-run install
    const dryOut = runBin([
      'on',
      '--agents',
      'all',
      '--scope',
      'both',
      '--preset',
      'ragdoll',
      '--lang',
      'zh',
      '--dry-run',
      '--yes',
      '--home',
      homeDir,
      '--cwd',
      cwd,
      '--ui-lang',
      'zh',
    ]);
    assert.ok(dryOut.includes('演练模式'));
    assert.equal(fs.existsSync(path.join(cwd, 'CLAUDE.md')), false);

    // real install across all agents in both scopes
    const installOut = runBin([
      'on',
      '--agents',
      'all',
      '--scope',
      'both',
      '--preset',
      'calico',
      '--lang',
      'zh',
      '--level',
      'medium',
      '--call-me',
      '前辈',
      '--yes',
      '--home',
      homeDir,
      '--cwd',
      cwd,
      '--ui-lang',
      'zh',
    ]);
    assert.ok(installOut.includes('猫娘化完成'));

    // verify status --json shows every supported scope active
    const statusAfterInstall = JSON.parse(
      runBin(['status', '--json', '--home', homeDir, '--cwd', cwd]),
    );
    for (const agent of statusAfterInstall) {
      if (agent.scopes.global.supported) {
        assert.equal(agent.scopes.global.installed, true, `${agent.id} global should be installed`);
        assert.equal(agent.scopes.global.metadata.preset, 'calico');
        assert.equal(agent.scopes.global.metadata.callMe, '前辈');
      }
      if (agent.scopes.project.supported) {
        assert.equal(agent.scopes.project.installed, true, `${agent.id} project should be installed`);
      }
    }

    // uninstall all
    const uninstallOut = runBin([
      'off',
      '--agents',
      'all',
      '--scope',
      'both',
      '--yes',
      '--home',
      homeDir,
      '--cwd',
      cwd,
      '--ui-lang',
      'zh',
    ]);
    assert.ok(uninstallOut.includes('卸载干净啦'));

    // verify status --json shows nothing installed
    const statusAfterUninstall = JSON.parse(
      runBin(['status', '--json', '--home', homeDir, '--cwd', cwd]),
    );
    for (const agent of statusAfterUninstall) {
      assert.equal(agent.scopes.global.installed, false, `${agent.id} global should be clean`);
      assert.equal(agent.scopes.project.installed, false, `${agent.id} project should be clean`);
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
