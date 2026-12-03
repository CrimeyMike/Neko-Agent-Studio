import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const BUILD_DIR = path.join(ROOT, '.sea-build');
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

const SEA_FUSE = 'NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2';

function run(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32' && /\.(cmd|bat)$/i.test(cmd),
    ...opts,
  });
  if (res.error) throw res.error;
  if (res.status !== 0) {
    throw new Error(`Command failed (${res.status}): ${cmd} ${args.join(' ')}`);
  }
}

function resolveToolJs(pkgName, relBin) {
  const localPath = path.join(ROOT, 'node_modules', pkgName, relBin);
  return fs.existsSync(localPath) ? localPath : null;
}

function runEsbuild(args) {
  const localEsbuild = resolveToolJs('esbuild', 'bin/esbuild');
  if (localEsbuild) {
    run(process.execPath, [localEsbuild, ...args]);
    return;
  }
  run(npxCmd(), ['--yes', 'esbuild', ...args]);
}

function runPostject(args) {
  const localPostject = resolveToolJs('postject', 'dist/cli.js');
  if (localPostject) {
    run(process.execPath, [localPostject, ...args]);
    return;
  }
  run(npxCmd(), ['--yes', 'postject', ...args]);
}

function npxCmd() {
  return process.platform === 'win32' ? 'npx.cmd' : 'npx';
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function setExecIfPosix(filePath) {
  if (process.platform !== 'win32') {
    fs.chmodSync(filePath, 0o755);
  }
}

function createZip(sourceDir, zipFilePath) {
  if (fs.existsSync(zipFilePath)) fs.unlinkSync(zipFilePath);
  if (process.platform === 'win32') {
    const ps = `Compress-Archive -Path '${sourceDir}\\*' -DestinationPath '${zipFilePath}' -Force`;
    run('powershell', ['-NoProfile', '-Command', ps]);
  } else {
    run('zip', ['-r', '-q', zipFilePath, '.'], { cwd: sourceDir });
  }
}

function createTarGz(sourceDir, archivePath) {
  if (fs.existsSync(archivePath)) fs.unlinkSync(archivePath);
  run('tar', ['-czf', archivePath, '-C', sourceDir, '.']);
}

function writeQuickStartGuide(destPath, { standalone, osName }) {
  const lines = standalone
    ? [
        `Neko Agent Studio v${PKG.version} (${osName} Standalone Edition)`,
        '==============================================================',
        '',
        'No Node.js installation required! / 无需安装 Node.js，开箱即用！',
        '',
        ...(osName === 'Windows'
          ? [
              '1. Double-click "Neko-Agent-Studio.exe" to open the visual studio in your browser.',
              '   双击 "Neko-Agent-Studio.exe" 即可自动打开浏览器可视化控制台。',
              '2. (Optional) Double-click "Create-Desktop-Shortcut.bat" to add a Desktop shortcut.',
              '   （可选）双击 "Create-Desktop-Shortcut.bat" 一键创建桌面快捷方式。',
            ]
          : osName === 'macOS'
            ? [
                '1. Double-click "Neko Agent Studio.app" or "Start-Neko-Agent-Studio.command".',
                '   双击 "Neko Agent Studio.app" 或 "Start-Neko-Agent-Studio.command" 启动。',
                '   (First launch on macOS: right-click -> Open to allow unsigned local app.)',
              ]
            : [
                '1. Run "./neko-agent-studio" to launch the visual studio in your browser.',
                '2. (Optional) Run "./install-desktop-shortcut.sh" to add an application menu icon.',
              ]),
        '',
        `Repository: ${PKG.homepage}`,
      ]
    : [
        `Neko Agent Studio v${PKG.version} (Cross-Platform Portable Edition)`,
        '===================================================================',
        '',
        'Requires Node.js >= 18. / 需要 Node.js >= 18（免装依赖，双击即用）',
        '',
        '- Windows : Double-click "Start-Neko-Agent-Studio.bat" (or "Create-Desktop-Shortcut.bat")',
        '- macOS   : Double-click "Start-Neko-Agent-Studio.command"',
        '- Linux   : Run "./start-neko-studio.sh" (or "./install-desktop-shortcut.sh")',
        '',
        `Repository: ${PKG.homepage}`,
      ];

  fs.writeFileSync(destPath, `${lines.join('\n')}\n`, 'utf8');
}

function buildPortable() {
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const stageDir = path.join(BUILD_DIR, 'portable');
  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(stageDir, { recursive: true });

  copyDir(path.join(ROOT, 'bin'), path.join(stageDir, 'bin'));
  copyDir(path.join(ROOT, 'src'), path.join(stageDir, 'src'));
  copyDir(path.join(ROOT, 'web'), path.join(stageDir, 'web'));
  fs.copyFileSync(path.join(ROOT, 'package.json'), path.join(stageDir, 'package.json'));
  fs.copyFileSync(path.join(ROOT, 'LICENSE'), path.join(stageDir, 'LICENSE'));

  const launcherFiles = [
    'Start-Neko-Agent-Studio.bat',
    'Create-Desktop-Shortcut.bat',
    'Start-Neko-Agent-Studio.command',
    'start-neko-studio.sh',
    'install-desktop-shortcut.sh',
  ];
  for (const name of launcherFiles) {
    const dest = path.join(stageDir, name);
    fs.copyFileSync(path.join(ROOT, 'launchers', name), dest);
    if (name.endsWith('.sh') || name.endsWith('.command')) {
      setExecIfPosix(dest);
    }
  }

  writeQuickStartGuide(path.join(stageDir, 'README-START.txt'), {
    standalone: false,
    osName: 'Portable',
  });

  const zipPath = path.join(DIST_DIR, 'Neko-Agent-Studio-portable.zip');
  createZip(stageDir, zipPath);
  console.log(`[OK] Built portable archive: ${zipPath}`);
  return zipPath;
}

function supportsNativeBuildSea() {
  try {
    const out = execFileSync(process.execPath, ['--help'], { encoding: 'utf8' });
    return out.includes('--build-sea');
  } catch {
    return false;
  }
}

function buildStandaloneBinary() {
  fs.mkdirSync(DIST_DIR, { recursive: true });
  fs.mkdirSync(BUILD_DIR, { recursive: true });

  const bundlePath = path.join(BUILD_DIR, 'neko-agent.cjs');
  const seaConfigPath = path.join(BUILD_DIR, 'sea-config.json');
  const blobPath = path.join(BUILD_DIR, 'sea-prep.blob');

  const isWin = process.platform === 'win32';
  const isMac = process.platform === 'darwin';
  const arch = process.arch;
  const exeName = isWin ? 'Neko-Agent-Studio.exe' : 'neko-agent-studio';
  const binaryPath = path.join(BUILD_DIR, exeName);

  // 1. Bundle all ESM sources into a single zero-dep CJS entry file
  console.log('1/4 Bundling ESM sources into single CJS entry...');
  runEsbuild([
    path.join(ROOT, 'bin', 'neko-agent.js'),
    '--bundle',
    '--platform=node',
    '--format=cjs',
    '--target=node20',
    '--external:node:*',
    `--outfile=${bundlePath}`,
  ]);

  const assets = {
    'web/index.html': path.join(ROOT, 'web', 'index.html'),
    'web/styles.css': path.join(ROOT, 'web', 'styles.css'),
    'web/app.js': path.join(ROOT, 'web', 'app.js'),
  };

  if (supportsNativeBuildSea()) {
    console.log('2/4 Building native SEA executable via node --build-sea...');
    const seaConfig = {
      main: bundlePath,
      output: binaryPath,
      disableExperimentalSEAWarning: true,
      useCodeCache: false,
      assets,
    };
    fs.writeFileSync(seaConfigPath, JSON.stringify(seaConfig, null, 2), 'utf8');
    run(process.execPath, ['--build-sea', seaConfigPath]);
  } else {
    console.log('2/4 Generating Node SEA preparation blob...');
    const seaConfig = {
      main: bundlePath,
      output: blobPath,
      disableExperimentalSEAWarning: true,
      useCodeCache: false,
      assets,
    };
    fs.writeFileSync(seaConfigPath, JSON.stringify(seaConfig, null, 2), 'utf8');
    run(process.execPath, ['--experimental-sea-config', seaConfigPath]);

    console.log('3/4 Copying Node runtime and injecting SEA blob via postject...');
    fs.copyFileSync(process.execPath, binaryPath);

    if (isMac) {
      try {
        run('codesign', ['--remove-signature', binaryPath]);
      } catch {
        // continue
      }
    } else if (isWin) {
      try {
        run('signtool', ['remove', '/s', binaryPath]);
      } catch {
        // signtool may not be installed on all machines; postject still handles unsigned/standard binaries
      }
    }

    const postjectArgs = [
      binaryPath,
      'NODE_SEA_BLOB',
      blobPath,
      '--sentinel-fuse',
      SEA_FUSE,
    ];
    if (isMac) {
      postjectArgs.push('--macho-segment-name', 'NODE_SEA');
    }
    runPostject(postjectArgs);

    if (isMac) {
      run('codesign', ['--sign', '-', binaryPath]);
    }
  }

  setExecIfPosix(binaryPath);

  // Smoke-test the built binary before packaging
  console.log('4/4 Smoke-testing standalone binary (--version & presets --json)...');
  const ver = execFileSync(binaryPath, ['--version'], { encoding: 'utf8' }).trim();
  if (ver !== PKG.version) {
    throw new Error(`Standalone binary version mismatch: expected ${PKG.version}, got ${ver}`);
  }
  const presets = JSON.parse(execFileSync(binaryPath, ['presets', '--json'], { encoding: 'utf8' }));
  if (!Array.isArray(presets) || presets.length !== 5) {
    throw new Error('Standalone binary presets smoke check failed');
  }

  // Package OS-specific double-click bundle
  const stageDir = path.join(BUILD_DIR, `pkg-${process.platform}-${arch}`);
  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(stageDir, { recursive: true });

  let outArchive;

  if (isWin) {
    fs.copyFileSync(binaryPath, path.join(stageDir, 'Neko-Agent-Studio.exe'));
    fs.copyFileSync(
      path.join(ROOT, 'launchers', 'Create-Desktop-Shortcut.bat'),
      path.join(stageDir, 'Create-Desktop-Shortcut.bat'),
    );
    writeQuickStartGuide(path.join(stageDir, 'README-START.txt'), {
      standalone: true,
      osName: 'Windows',
    });
    outArchive = path.join(DIST_DIR, `Neko-Agent-Studio-win-${arch}.zip`);
    createZip(stageDir, outArchive);
  } else if (isMac) {
    // Include both clickable .app bundle and fallback .command launcher
    const appContents = path.join(stageDir, 'Neko Agent Studio.app', 'Contents');
    const appMacOS = path.join(appContents, 'MacOS');
    fs.mkdirSync(appMacOS, { recursive: true });
    fs.copyFileSync(binaryPath, path.join(appMacOS, 'neko-agent-studio'));
    setExecIfPosix(path.join(appMacOS, 'neko-agent-studio'));

    const launcherScript = path.join(appMacOS, 'launch.sh');
    fs.writeFileSync(
      launcherScript,
      [
        '#!/usr/bin/env bash',
        'DIR="$(cd "$(dirname "$0")" && pwd)"',
        'osascript -e "tell application \\"Terminal\\" to do script \\"\\\\\\"$DIR/neko-agent-studio\\\\\\" ui\\"" -e "tell application \\"Terminal\\" to activate"',
      ].join('\n') + '\n',
      'utf8',
    );
    setExecIfPosix(launcherScript);

    fs.writeFileSync(
      path.join(appContents, 'Info.plist'),
      `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>Neko Agent Studio</string>
  <key>CFBundleDisplayName</key>
  <string>Neko Agent Studio</string>
  <key>CFBundleIdentifier</key>
  <string>com.crimeymike.neko-agent-studio</string>
  <key>CFBundleVersion</key>
  <string>${PKG.version}</string>
  <key>CFBundleShortVersionString</key>
  <string>${PKG.version}</string>
  <key>CFBundleExecutable</key>
  <string>launch.sh</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
</dict>
</plist>
`,
      'utf8',
    );

    fs.copyFileSync(binaryPath, path.join(stageDir, 'neko-agent-studio'));
    setExecIfPosix(path.join(stageDir, 'neko-agent-studio'));
    fs.copyFileSync(
      path.join(ROOT, 'launchers', 'Start-Neko-Agent-Studio.command'),
      path.join(stageDir, 'Start-Neko-Agent-Studio.command'),
    );
    setExecIfPosix(path.join(stageDir, 'Start-Neko-Agent-Studio.command'));
    writeQuickStartGuide(path.join(stageDir, 'README-START.txt'), {
      standalone: true,
      osName: 'macOS',
    });

    outArchive = path.join(DIST_DIR, `Neko-Agent-Studio-macos-${arch}.zip`);
    createZip(stageDir, outArchive);
  } else {
    fs.copyFileSync(binaryPath, path.join(stageDir, 'neko-agent-studio'));
    setExecIfPosix(path.join(stageDir, 'neko-agent-studio'));
    fs.copyFileSync(
      path.join(ROOT, 'launchers', 'install-desktop-shortcut.sh'),
      path.join(stageDir, 'install-desktop-shortcut.sh'),
    );
    setExecIfPosix(path.join(stageDir, 'install-desktop-shortcut.sh'));
    writeQuickStartGuide(path.join(stageDir, 'README-START.txt'), {
      standalone: true,
      osName: 'Linux',
    });
    outArchive = path.join(DIST_DIR, `Neko-Agent-Studio-linux-${arch}.tar.gz`);
    createTarGz(stageDir, outArchive);
  }

  console.log(`[OK] Built standalone release archive: ${outArchive}`);
  return outArchive;
}

const modeArgIdx = process.argv.indexOf('--mode');
const mode = modeArgIdx >= 0 ? process.argv[modeArgIdx + 1] : 'all';

if (mode === 'portable') {
  buildPortable();
} else if (mode === 'binary') {
  buildStandaloneBinary();
} else {
  buildPortable();
  buildStandaloneBinary();
}
