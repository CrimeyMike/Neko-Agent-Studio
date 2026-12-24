import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');
const DIST_DIR = path.join(REPO_ROOT, 'dist');
const TOOL_DIR = path.join(os.tmpdir(), 'neko-promo-tools');

const requireFromTools = createRequire(path.join(TOOL_DIR, 'package.json'));
const { chromium } = requireFromTools('playwright-core');
const ffmpegPath = requireFromTools('ffmpeg-static');

const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = Number(process.env.PROMO_FPS || 60);
const DURATION_SEC = 60;
const TOTAL_FRAMES = FPS * DURATION_SEC;

const OUT_MP4 = path.join(DIST_DIR, `Neko-Agent-Studio-Promo-1080p${FPS}.mp4`);
const OUT_GRID = path.join(DIST_DIR, 'promo-qa-grid.png');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function findBrowserExecutable() {
  const candidates = [
    process.env.PROGRAMFILES && path.join(process.env.PROGRAMFILES, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    process.env['PROGRAMFILES(X86)'] && path.join(process.env['PROGRAMFILES(X86)'], 'Google', 'Chrome', 'Application', 'chrome.exe'),
    process.env['PROGRAMFILES(X86)'] && path.join(process.env['PROGRAMFILES(X86)'], 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    process.env.PROGRAMFILES && path.join(process.env.PROGRAMFILES, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not locate Chrome or Edge executable on this machine.');
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = null;
      if (reqPath === '/' || reqPath === '/promo-stage.html') {
        filePath = path.join(__dirname, 'promo-stage.html');
      } else if (reqPath.startsWith('/promo/')) {
        const name = path.basename(reqPath);
        filePath = path.join(__dirname, name);
      } else if (reqPath.startsWith('/assets/')) {
        const name = path.basename(reqPath);
        filePath = path.join(REPO_ROOT, 'docs', 'assets', name);
      }
      if (!filePath || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

async function main() {
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const browserPath = findBrowserExecutable();
  const { server, url } = await startStaticServer();

  console.log(`[1/3] Launching headless Edge (${browserPath}) at ${WIDTH}x${HEIGHT} @ ${FPS}fps (${TOTAL_FRAMES} frames)...`);

  const browser = await chromium.launch({
    executablePath: browserPath,
    headless: true,
    args: [
      '--disable-gpu-sandbox',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      `--window-size=${WIDTH},${HEIGHT}`,
      '--force-device-scale-factor=1',
      '--hide-scrollbars',
    ],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    // Ensure all images are completely decoded before frame 0
    await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = r; img.onerror = r; }),
        ),
      );
    });

    const cdp = await context.newCDPSession(page);

    console.log(`[2/3] Streaming ${TOTAL_FRAMES} frames directly into ffmpeg (${OUT_MP4})...`);
    const ffmpeg = spawn(
      ffmpegPath,
      [
        '-y',
        '-f', 'image2pipe',
        '-vcodec', 'mjpeg',
        '-r', String(FPS),
        '-i', '-',
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-profile:v', 'high',
        '-level', '4.2',
        '-crf', '17',
        '-preset', 'fast',
        '-movflags', '+faststart',
        OUT_MP4,
      ],
      { stdio: ['pipe', 'ignore', 'pipe'] },
    );

    let ffmpegStderr = '';
    ffmpeg.stderr.on('data', (chunk) => {
      ffmpegStderr += chunk.toString();
    });

    const startMs = Date.now();
    for (let frame = 0; frame < TOTAL_FRAMES; frame += 1) {
      const t = frame / FPS;
      await page.evaluate((sec) => window.seekTo(sec), t);
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 94,
        fromSurface: true,
      });
      const buf = Buffer.from(data, 'base64');
      if (!ffmpeg.stdin.write(buf)) {
        await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
      }

      if ((frame + 1) % (FPS * 10) === 0 || frame === TOTAL_FRAMES - 1) {
        const elapsed = ((Date.now() - startMs) / 1000).toFixed(1);
        const pct = (((frame + 1) / TOTAL_FRAMES) * 100).toFixed(0);
        console.log(`  progress: ${pct}% (${frame + 1}/${TOTAL_FRAMES} frames, ${elapsed}s elapsed)`);
      }
    }

    ffmpeg.stdin.end();
    const exitCode = await new Promise((resolve) => ffmpeg.on('close', resolve));
    if (exitCode !== 0) {
      throw new Error(`ffmpeg failed (${exitCode}):\n${ffmpegStderr.slice(-1200)}`);
    }

    const stats = fs.statSync(OUT_MP4);
    console.log(`[OK] Rendered MP4: ${OUT_MP4} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`);

    // [3/3] Generate a single 3x3 visual QA contact sheet across all 7 Acts (saves vision tokens!)
    console.log('[3/3] Generating 3x3 keyframe QA contact sheet...');
    const sampleTimes = [4.5, 8.8, 13.0, 17.6, 23.0, 31.8, 41.8, 49.0, 51.8];
    const tmpFramesDir = path.join(os.tmpdir(), 'neko-promo-qa-frames');
    fs.rmSync(tmpFramesDir, { recursive: true, force: true });
    fs.mkdirSync(tmpFramesDir, { recursive: true });

    for (let i = 0; i < sampleTimes.length; i += 1) {
      await page.evaluate((sec) => window.seekTo(sec), sampleTimes[i]);
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
      });
      fs.writeFileSync(path.join(tmpFramesDir, `frame_${i}.png`), Buffer.from(data, 'base64'));
    }

    const tileRes = spawnSync(
      ffmpegPath,
      [
        '-y',
        '-i', path.join(tmpFramesDir, 'frame_%d.png'),
        '-vf', 'scale=640:360,tile=3x3:padding=6:margin=6:color=#1d1d1f',
        OUT_GRID,
      ],
      { encoding: 'utf8' },
    );
    fs.rmSync(tmpFramesDir, { recursive: true, force: true });
    if (tileRes.status !== 0) {
      throw new Error(`QA grid tile failed: ${tileRes.stderr}`);
    }
    console.log(`[OK] Saved 3x3 QA contact sheet: ${OUT_GRID}`);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
