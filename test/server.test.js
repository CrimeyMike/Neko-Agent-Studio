import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { startStudioServer } from '../src/server.js';

function makeTempEnv() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'neko-studio-test-'));
  const homeDir = path.join(root, 'home');
  const cwd = path.join(root, 'project');
  fs.mkdirSync(homeDir, { recursive: true });
  fs.mkdirSync(cwd, { recursive: true });
  return { root, homeDir, cwd };
}

test('Studio HTTP server serves assets and executes full state -> preview -> apply -> uninstall flow', async () => {
  const { root, homeDir, cwd } = makeTempEnv();
  const studio = await startStudioServer({ port: 0, homeDir, cwd, defaultUiLang: 'zh' });

  try {
    // Prepare pre-existing user GEMINI.md to ensure lossless injection & restore
    const geminiFile = path.join(homeDir, '.gemini', 'GEMINI.md');
    fs.mkdirSync(path.dirname(geminiFile), { recursive: true });
    fs.writeFileSync(geminiFile, '# Existing Gemini Rule\n- Keep concise.\n', 'utf8');

    // 1. Static frontend assets
    const htmlRes = await fetch(`${studio.url}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.ok(html.includes('Neko Agent Studio'));

    const cssRes = await fetch(`${studio.url}/styles.css`);
    assert.equal(cssRes.status, 200);

    const jsRes = await fetch(`${studio.url}/app.js`);
    assert.equal(jsRes.status, 200);

    const iconRes = await fetch(`${studio.url}/favicon.svg`);
    assert.equal(iconRes.status, 200);

    // 2. GET /api/state
    const stateRes = await fetch(`${studio.url}/api/state`);
    assert.equal(stateRes.status, 200);
    const stateData = await stateRes.json();
    assert.equal(stateData.ok, true);
    assert.equal(stateData.presets.length, 5);
    assert.equal(stateData.agents.length, 14);
    const geminiAgent = stateData.agents.find((a) => a.id === 'gemini-cli');
    assert.equal(geminiAgent.detected, true);
    assert.deepEqual(geminiAgent.surfaces, ['cli']);
    assert.equal(geminiAgent.scopes.global.installed, false);

    // 3. POST /api/preview with advanced custom options
    const previewRes = await fetch(`${studio.url}/api/preview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        preset: 'calico',
        lang: 'zh',
        level: 'full',
        callMe: '前辈',
        nekoName: '小橘',
        catchphrase: '呜喵~',
        allowActions: false,
        allowKaomoji: false,
        customNotes: '每次修完 Bug 提醒我喝水',
      }),
    });
    assert.equal(previewRes.status, 200);
    const previewData = await previewRes.json();
    assert.equal(previewData.ok, true);
    assert.ok(previewData.prompt.includes('小橘'));
    assert.ok(previewData.prompt.includes('前辈'));
    assert.ok(previewData.prompt.includes('呜喵~'));
    assert.ok(previewData.prompt.includes('每次修完 Bug 提醒我喝水'));
    assert.ok(!previewData.sample.nekoReply.includes('*('));

    // 4. POST /api/apply to Gemini CLI + Antigravity + Cursor + VS Code Copilot (global desktop + CLI)
    const applyRes = await fetch(`${studio.url}/api/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentIds: ['gemini-cli', 'antigravity', 'cursor', 'copilot'],
        scope: 'global',
        preset: 'ragdoll',
        lang: 'zh',
        level: 'medium',
        callMe: '主人',
        nekoName: '雪球',
        customNotes: '写完测试要表扬主人',
      }),
    });
    assert.equal(applyRes.status, 200);
    const applyData = await applyRes.json();
    assert.equal(applyData.ok, true);
    assert.equal(applyData.outcome.results.length, 4);
    assert.equal(fs.existsSync(path.join(homeDir, '.cursor', 'rules', 'neko-agent.mdc')), true);

    const updatedGemini = fs.readFileSync(geminiFile, 'utf8');
    assert.ok(updatedGemini.includes('# Existing Gemini Rule'));
    assert.ok(updatedGemini.includes('雪球'));
    assert.ok(updatedGemini.includes('写完测试要表扬主人'));

    const stateAfterApply = await (await fetch(`${studio.url}/api/state`)).json();
    assert.equal(stateAfterApply.activeConfig.nekoName, '雪球');
    assert.equal(stateAfterApply.activeConfig.preset, 'ragdoll');

    // 5. POST /api/uninstall restores original GEMINI.md and deletes dedicated rules
    const uninstallRes = await fetch(`${studio.url}/api/uninstall`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentIds: ['gemini-cli', 'antigravity', 'cursor', 'copilot'],
        scope: 'global',
      }),
    });
    assert.equal(uninstallRes.status, 200);
    const uninstallData = await uninstallRes.json();
    assert.equal(uninstallData.ok, true);
    assert.equal(fs.readFileSync(geminiFile, 'utf8'), '# Existing Gemini Rule\n- Keep concise.\n');
    assert.equal(
      fs.existsSync(path.join(homeDir, '.gemini', 'config', 'rules', 'neko-agent.md')),
      false,
    );
    assert.equal(fs.existsSync(path.join(homeDir, '.cursor', 'rules', 'neko-agent.mdc')), false);
  } finally {
    await studio.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Studio server returns 400 when applying with no selected agents', async () => {
  const { root, homeDir, cwd } = makeTempEnv();
  const studio = await startStudioServer({ port: 0, homeDir, cwd });
  try {
    const res = await fetch(`${studio.url}/api/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentIds: [] }),
    });
    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.ok, false);
  } finally {
    await studio.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
});
