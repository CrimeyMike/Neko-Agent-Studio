import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { startStudioServer } from '../src/server.js';
import {
  applyWallpaper,
  deleteWallpaper,
  detectImageMimeFromBytes,
  listWallpaperState,
  resolveWallpaperFile,
  revertWallpaper,
  saveUploadedWallpaper,
  stripJsonCommentsAndTrailingCommas,
} from '../src/wallpaper.js';

// Minimal valid 1x1 transparent PNG
const SAMPLE_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

function makeTempHome() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'neko-wallpaper-test-'));
  const homeDir = path.join(root, 'home');
  fs.mkdirSync(homeDir, { recursive: true });
  return { root, homeDir };
}

test('detects valid image magic bytes and rejects non-image uploads', () => {
  assert.equal(detectImageMimeFromBytes(SAMPLE_PNG), 'image/png');
  assert.equal(detectImageMimeFromBytes(Buffer.from('not an image at all')), null);

  const { root, homeDir } = makeTempHome();
  try {
    assert.throws(
      () =>
        saveUploadedWallpaper({
          filename: 'fake.png',
          mimeType: 'text/plain',
          buffer: Buffer.from('hello world'),
          homeDir,
        }),
      /Unsupported image format/,
    );
    assert.throws(
      () => resolveWallpaperFile({ id: '../../etc/passwd', homeDir }),
      /Invalid wallpaper ID/,
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('strips JSONC comments and trailing commas without corrupting URLs inside strings', () => {
  const jsonc = `{
    // user comment
    "editor.fontSize": 14,
    /* block comment */
    "homepage": "https://example.com/a//b",
    "fileUri": "file:///C:/Users/test/sylphy.png",
  }`;
  const parsed = JSON.parse(stripJsonCommentsAndTrailingCommas(jsonc));
  assert.equal(parsed['editor.fontSize'], 14);
  assert.equal(parsed.homepage, 'https://example.com/a//b');
  assert.equal(parsed.fileUri, 'file:///C:/Users/test/sylphy.png');
});

test('saves wallpaper, applies to Studio + Antigravity IDE + Windows Terminal + Kitty, and reverts cleanly', () => {
  const { root, homeDir } = makeTempHome();
  try {
    // Seed existing Antigravity IDE JSONC settings and Windows Terminal settings
    const agySettings = path.join(homeDir, 'AppData', 'Roaming', 'Antigravity', 'User', 'settings.json');
    fs.mkdirSync(path.dirname(agySettings), { recursive: true });
    fs.writeFileSync(
      agySettings,
      '{\n  // Keep my theme\n  "workbench.colorTheme": "Default Dark Modern",\n}\n',
      'utf8',
    );

    const wtSettings = path.join(
      homeDir,
      'AppData',
      'Local',
      'Packages',
      'Microsoft.WindowsTerminal_8wekyb3d8bbwe',
      'LocalState',
      'settings.json',
    );
    fs.mkdirSync(path.dirname(wtSettings), { recursive: true });
    fs.writeFileSync(wtSettings, JSON.stringify({ profiles: { defaults: { fontSize: 12 } } }), 'utf8');

    const kittyConf = path.join(homeDir, '.config', 'kitty', 'kitty.conf');
    fs.mkdirSync(path.dirname(kittyConf), { recursive: true });
    fs.writeFileSync(kittyConf, 'font_size 13.0\n', 'utf8');

    const saved = saveUploadedWallpaper({
      filename: '希露菲.png',
      mimeType: 'image/png',
      buffer: SAMPLE_PNG,
      homeDir,
    });
    assert.equal(saved.label, '希露菲.png');

    // Apply across all 4 targets
    const applied = applyWallpaper({
      wallpaperId: saved.id,
      targetIds: ['neko-studio', 'antigravity-ide', 'windows-terminal', 'kitty'],
      opacity: 0.25,
      blur: 2,
      fit: 'character-right',
      homeDir,
      platform: 'win32',
    });
    assert.equal(applied.results.length, 4);

    // Verify Antigravity IDE settings kept existing key and added background.fullscreen
    const agyAfter = JSON.parse(fs.readFileSync(agySettings, 'utf8'));
    assert.equal(agyAfter['workbench.colorTheme'], 'Default Dark Modern');
    assert.equal(agyAfter['background.enabled'], true);
    assert.equal(agyAfter['background.fullscreen'].opacity, 0.75);
    assert.equal(agyAfter['background.fullscreen'].position, 'right bottom');
    assert.ok(agyAfter['background.fullscreen'].images[0].startsWith('file:///'));

    // Verify Windows Terminal settings kept fontSize and added official backgroundImage props
    const wtAfter = JSON.parse(fs.readFileSync(wtSettings, 'utf8'));
    assert.equal(wtAfter.profiles.defaults.fontSize, 12);
    assert.equal(wtAfter.profiles.defaults.backgroundImageOpacity, 0.25);
    assert.equal(wtAfter.profiles.defaults.backgroundImageAlignment, 'bottomRight');

    // Verify Kitty conf kept font_size and injected managed block
    const kittyAfter = fs.readFileSync(kittyConf, 'utf8');
    assert.ok(kittyAfter.includes('font_size 13.0'));
    assert.ok(kittyAfter.includes('NEKO-AGENT-WALLPAPER:START'));

    // Verify status reflects active
    const st = listWallpaperState({ homeDir, platform: 'win32' });
    assert.equal(st.studio.wallpaperId, saved.id);
    assert.equal(st.targets.find((t) => t.id === 'antigravity-ide').active, true);
    assert.equal(st.targets.find((t) => t.id === 'windows-terminal').active, true);

    // Revert cleanly
    const reverted = revertWallpaper({
      targetIds: ['neko-studio', 'antigravity-ide', 'windows-terminal', 'kitty'],
      homeDir,
      platform: 'win32',
    });
    assert.equal(reverted.results.length, 4);

    const agyReverted = JSON.parse(fs.readFileSync(agySettings, 'utf8'));
    assert.equal(agyReverted['workbench.colorTheme'], 'Default Dark Modern');
    assert.equal(agyReverted['background.enabled'], undefined);

    const wtReverted = JSON.parse(fs.readFileSync(wtSettings, 'utf8'));
    assert.equal(wtReverted.profiles.defaults.fontSize, 12);
    assert.equal(wtReverted.profiles.defaults.backgroundImage, undefined);

    assert.equal(fs.readFileSync(kittyConf, 'utf8'), 'font_size 13.0\n');

    // Delete wallpaper
    deleteWallpaper({ id: saved.id, homeDir });
    const afterDel = listWallpaperState({ homeDir, platform: 'win32' });
    assert.equal(afterDel.wallpapers.length, 0);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Studio HTTP API supports wallpaper upload, file serving, apply, revert, and delete', async () => {
  const { root, homeDir } = makeTempHome();
  const studio = await startStudioServer({ port: 0, homeDir, cwd: root });
  try {
    // Upload raw PNG
    const uploadRes = await fetch(`${studio.url}/api/wallpapers/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'image/png',
        'X-Filename': encodeURIComponent('sylphy.png'),
      },
      body: SAMPLE_PNG,
    });
    assert.equal(uploadRes.status, 200);
    const uploaded = await uploadRes.json();
    assert.equal(uploaded.ok, true);
    assert.equal(uploaded.wallpaper.label, 'sylphy.png');

    // Fetch served image binary
    const fileRes = await fetch(`${studio.url}${uploaded.wallpaper.url}`);
    assert.equal(fileRes.status, 200);
    assert.equal(fileRes.headers.get('content-type'), 'image/png');
    const bytes = Buffer.from(await fileRes.arrayBuffer());
    assert.deepEqual(bytes, SAMPLE_PNG);

    // Apply to neko-studio
    const applyRes = await fetch(`${studio.url}/api/wallpapers/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        wallpaperId: uploaded.wallpaper.id,
        targetIds: ['neko-studio'],
        opacity: 0.3,
        blur: 4,
        fit: 'character-right',
      }),
    });
    assert.equal(applyRes.status, 200);
    const applied = await applyRes.json();
    assert.equal(applied.studio.wallpaperId, uploaded.wallpaper.id);
    assert.equal(applied.studio.fit, 'character-right');

    // Revert
    const revertRes = await fetch(`${studio.url}/api/wallpapers/revert`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetIds: ['neko-studio'] }),
    });
    assert.equal(revertRes.status, 200);
    const reverted = await revertRes.json();
    assert.equal(reverted.studio, null);

    // Delete
    const delRes = await fetch(`${studio.url}/api/wallpapers/${encodeURIComponent(uploaded.wallpaper.id)}`, {
      method: 'DELETE',
    });
    assert.equal(delRes.status, 200);
    const deleted = await delRes.json();
    assert.equal(deleted.wallpapers.length, 0);
  } finally {
    await studio.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
});
