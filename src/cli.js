import os from 'node:os';
import path from 'node:path';
import {
  AGENT_IDS,
  AGENT_MAP,
  CLI_AGENT_IDS,
  DESKTOP_AGENT_IDS,
  detectAgents,
} from './agents.js';
import {
  inspectStatus,
  installNeko,
  uninstallNeko,
} from './injector.js';
import {
  DEFAULT_CALL_ME,
  LANGUAGES,
  LEVELS,
  PACKAGE_VERSION,
  PRESETS,
  PRESET_IDS,
  SUPPORTED_LANGUAGES,
  SUPPORTED_LEVELS,
  renderPersonaPrompt,
  sanitizeCallMe,
} from './presets.js';
import {
  isRunningInSea,
  openInBrowser,
  startStudioServer,
} from './server.js';
import {
  color,
  confirmPrompt,
  detectUiLang,
  inputPrompt,
  isInteractiveTerminal,
  multiSelectPrompt,
  renderBanner,
  selectPrompt,
} from './ui.js';

const COMMANDS = new Set([
  'ui',
  'studio',
  'web',
  'wizard',
  'install',
  'on',
  'uninstall',
  'off',
  'status',
  'preview',
  'presets',
  'agents',
  'help',
]);

/**
 * Parse CLI argv into { command, flags, positionals }.
 */
export function parseArgs(argv) {
  const flags = {
    help: false,
    version: false,
    yes: false,
    dryRun: false,
    json: false,
    noOpen: false,
    allowActions: true,
    allowKaomoji: true,
  };
  const positionals = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '-h' || arg === '--help') {
      flags.help = true;
    } else if (arg === '-v' || arg === '--version') {
      flags.version = true;
    } else if (arg === '-y' || arg === '--yes') {
      flags.yes = true;
    } else if (arg === '--dry-run') {
      flags.dryRun = true;
    } else if (arg === '--json') {
      flags.json = true;
    } else if (arg === '--no-open') {
      flags.noOpen = true;
    } else if (arg === '--no-actions') {
      flags.allowActions = false;
    } else if (arg === '--no-kaomoji') {
      flags.allowKaomoji = false;
    } else if (arg.startsWith('--') && arg.includes('=')) {
      const idx = arg.indexOf('=');
      assignFlag(flags, arg.slice(0, idx), arg.slice(idx + 1));
    } else if (
      [
        '-p',
        '--preset',
        '-l',
        '--lang',
        '-i',
        '--level',
        '-c',
        '--call-me',
        '--name',
        '--catchphrase',
        '--notes',
        '-a',
        '--agents',
        '-s',
        '--scope',
        '--port',
        '--cwd',
        '--home',
        '--ui-lang',
      ].includes(arg)
    ) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('-')) {
        throw new Error(`Missing value for option "${arg}".`);
      }
      assignFlag(flags, arg, next);
      i += 1;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option "${arg}". Run "neko-agent --help" for usage.`);
    } else {
      positionals.push(arg);
    }
  }

  let command = null;
  if (positionals.length > 0 && COMMANDS.has(positionals[0])) {
    command = positionals.shift();
  } else if (positionals.length > 0) {
    throw new Error(`Unknown command "${positionals[0]}". Run "neko-agent --help" for usage.`);
  }

  return { command, flags, positionals };
}

function assignFlag(flags, key, value) {
  switch (key) {
    case '-p':
    case '--preset':
      flags.preset = value.toLowerCase();
      break;
    case '-l':
    case '--lang':
      flags.lang = value.toLowerCase();
      break;
    case '-i':
    case '--level':
      flags.level = value.toLowerCase();
      break;
    case '-c':
    case '--call-me':
      flags.callMe = value;
      break;
    case '--name':
      flags.nekoName = value;
      break;
    case '--catchphrase':
      flags.catchphrase = value;
      break;
    case '--notes':
      flags.customNotes = value;
      break;
    case '-a':
    case '--agents':
      flags.agents = value;
      break;
    case '-s':
    case '--scope':
      flags.scope = value.toLowerCase();
      break;
    case '--port': {
      const parsed = Number.parseInt(value, 10);
      if (Number.isNaN(parsed) || parsed < 0 || parsed > 65535) {
        throw new Error(`Invalid port "${value}". Expected 0-65535.`);
      }
      flags.port = parsed;
      break;
    }
    case '--cwd':
      flags.cwd = path.resolve(value);
      break;
    case '--home':
      flags.home = path.resolve(value);
      break;
    case '--ui-lang':
      flags.uiLang = value.toLowerCase();
      break;
    default:
      throw new Error(`Unknown option "${key}".`);
  }
}

function resolveAgentSelection(rawAgents, { homeDir, cwd }) {
  if (!rawAgents || rawAgents === 'detected') {
    const detected = detectAgents({ homeDir, cwd })
      .filter((a) => a.detected)
      .map((a) => a.id);
    return detected.length > 0 ? detected : ['antigravity', 'gemini-cli', 'claude-code', 'cursor'];
  }
  if (rawAgents === 'all') {
    return [...AGENT_IDS];
  }
  if (rawAgents === 'desktop') {
    return [...DESKTOP_AGENT_IDS];
  }
  if (rawAgents === 'cli') {
    return [...CLI_AGENT_IDS];
  }
  const ids = rawAgents
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  for (const id of ids) {
    if (!AGENT_MAP[id]) {
      throw new Error(`Unknown agent "${id}". Available: ${AGENT_IDS.join(', ')}`);
    }
  }
  if (ids.length === 0) {
    throw new Error('No agents specified.');
  }
  return Array.from(new Set(ids));
}

function printHelp(uiLang) {
  const zh = uiLang === 'zh';
  const lines = zh
    ? [
        renderBanner('zh', PACKAGE_VERSION),
        color.bold('用法:'),
        '  npx neko-agent                         启动可视化控制面板（推荐！）',
        '  npx neko-agent ui [--port 4173]        打开可视化猫娘面板（别名: studio / web）',
        '  npx neko-agent wizard                  启动纯终端交互式向导',
        '  npx neko-agent install [选项]          命令行一键注入/更新猫娘人格（别名: on）',
        '  npx neko-agent uninstall [选项]        无损卸载并还原原配置（别名: off）',
        '  npx neko-agent status                  查看各大 AI Agent 当前猫娘状态',
        '  npx neko-agent preview [选项]          预览生成的猫娘提示词与示例台词',
        '  npx neko-agent presets                 查看所有内置猫娘性格预设',
        '  npx neko-agent agents                  查看所有支持的 AI Agent 及路径',
        '',
        color.bold('常用选项:'),
        `  -p, --preset <id>      性格预设: ${PRESET_IDS.join(' | ')} (默认: ragdoll)`,
        `  -l, --lang <lang>      提示词语言: ${SUPPORTED_LANGUAGES.join(' | ')} (默认: zh)`,
        `  -i, --level <level>    猫娘浓度: ${SUPPORTED_LEVELS.join(' | ')} (默认: medium)`,
        '  -c, --call-me <name>   自定义称呼（例如: 主人 / 前辈 / Master / ご主人様）',
        '      --name <name>      自定义猫娘昵称（例如: 雪球 / 小橘）',
        '      --catchphrase <t>  自定义专属口癖（例如: 喵~ / 呜喵）',
        '      --notes <text>     额外自定义补充设定',
        '      --no-actions       关闭 *(晃尾巴)* 类动作描写',
        '      --no-kaomoji       关闭颜文字',
        '  -a, --agents <list>    目标 Agent（逗号分隔 ID，或 detected / desktop / cli / all）',
        '  -s, --scope <scope>    生效范围: global | project | both (默认: global)',
        '      --port <port>      可视化面板端口（默认: 4173）',
        '      --no-open          启动面板时不自动打开浏览器',
        '  -y, --yes              跳过交互确认，直接按参数执行',
        '      --dry-run          演练模式，仅打印改动计划，不修改任何文件',
        '      --ui-lang <zh|en>  切换命令行界面语言',
        '      --json             以 JSON 格式输出（适用于 status / presets / agents）',
        '  -v, --version          显示版本号',
        '  -h, --help             显示帮助信息',
        '',
        color.bold('一键示例:'),
        color.dim('  # 打开可视化猫娘控制面板（自动识别本机 Gemini / Antigravity / Claude 等）'),
        '  npx neko-agent ui',
        color.dim('  # 命令行一键把本机检测到的所有 Agent 变成傲娇三花猫娘'),
        '  npx neko-agent on -p calico -l zh -i medium -c 前辈 -y',
        color.dim('  # 一键无损卸载所有猫娘配置'),
        '  npx neko-agent off -a all -s both -y',
        '',
      ]
    : [
        renderBanner('en', PACKAGE_VERSION),
        color.bold('Usage:'),
        '  npx neko-agent                         Launch Neko Agent Studio visual dashboard',
        '  npx neko-agent ui [--port 4173]        Open visual dashboard (aliases: studio, web)',
        '  npx neko-agent wizard                  Launch terminal interactive wizard',
        '  npx neko-agent install [options]       Inject/update catgirl persona (alias: on)',
        '  npx neko-agent uninstall [options]     Safely remove persona & restore files (alias: off)',
        '  npx neko-agent status                  Show detection & catgirl status for all agents',
        '  npx neko-agent preview [options]       Preview generated prompt & sample dialogue',
        '  npx neko-agent presets                 List all built-in catgirl personalities',
        '  npx neko-agent agents                  List all supported AI agents & config paths',
        '',
        color.bold('Options:'),
        `  -p, --preset <id>      Persona preset: ${PRESET_IDS.join(' | ')} (default: ragdoll)`,
        `  -l, --lang <lang>      Prompt language: ${SUPPORTED_LANGUAGES.join(' | ')} (default: en)`,
        `  -i, --level <level>    Neko intensity: ${SUPPORTED_LEVELS.join(' | ')} (default: medium)`,
        '  -c, --call-me <name>   How the catgirl addresses you (e.g. Master, Senpai, 主人)',
        '      --name <name>      Custom catgirl name (e.g. Mochi, Luna)',
        '      --catchphrase <t>  Custom catchphrase / particle (e.g. nya~, mew~)',
        '      --notes <text>     Extra custom persona instructions',
        '      --no-actions       Disable parenthetical action cues',
        '      --no-kaomoji       Disable kaomoji',
        '  -a, --agents <list>    Comma-separated IDs, or "detected" / "desktop" / "cli" / "all"',
        '  -s, --scope <scope>    Scope: global | project | both (default: global)',
        '      --port <port>      Visual dashboard port (default: 4173)',
        '      --no-open          Start dashboard without auto-opening a browser',
        '  -y, --yes              Skip interactive prompts and apply directly',
        '      --dry-run          Show planned file changes without writing to disk',
        '      --ui-lang <zh|en>  Switch CLI interface language',
        '      --json             Output JSON (for status / presets / agents)',
        '  -v, --version          Print version',
        '  -h, --help             Show this help',
        '',
        color.bold('Quick Examples:'),
        color.dim('  # Launch visual control studio in your browser'),
        '  npx neko-agent ui',
        color.dim('  # Turn all detected agents into a Tsundere Calico catgirl'),
        '  npx neko-agent on -p calico -l en -i medium -c Senpai -y',
        color.dim('  # Cleanly uninstall from everywhere'),
        '  npx neko-agent off -a all -s both -y',
        '',
      ];
  console.log(lines.join('\n'));
}

async function handleStudio({ uiLang, flags, homeDir, cwd }) {
  const zh = uiLang === 'zh';
  const port = flags.port !== undefined ? flags.port : 4173;

  const instance = await startStudioServer({
    port,
    homeDir,
    cwd,
    defaultUiLang: uiLang,
  });

  console.log(renderBanner(uiLang, PACKAGE_VERSION));
  console.log(
    `  ${color.green('✔')} ${color.bold(
      zh ? 'Neko Agent Studio 可视化面板已启动！' : 'Neko Agent Studio is running!',
    )}`,
  );
  console.log(`  ${color.pink('➜')} ${color.bold(color.cyan(instance.url))}`);
  console.log(
    `  ${color.dim(
      zh
        ? '仅监听本机 127.0.0.1，按 Ctrl+C 随时关闭面板喵~'
        : 'Bound locally to 127.0.0.1 only. Press Ctrl+C to stop, nya~',
    )}\n`,
  );

  if (!flags.noOpen) {
    openInBrowser(instance.url);
  }

  await new Promise((resolve) => {
    const shutdown = async () => {
      process.stdout.write(
        `\n${color.dim(zh ? '正在关闭 Neko Agent Studio 喵~' : 'Stopping Neko Agent Studio, nya~')}\n`,
      );
      try {
        await instance.close();
      } catch {
        // ignore
      }
      resolve();
    };
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  });
}

function handlePresets({ uiLang, flags }) {
  if (flags.json) {
    console.log(
      JSON.stringify(
        Object.values(PRESETS).map((p) => ({
          id: p.id,
          icon: p.icon,
          accent: p.accent,
          badge: p.badge,
          name: p.name,
          tagline: p.tagline,
        })),
        null,
        2,
      ),
    );
    return;
  }

  console.log(renderBanner(uiLang, PACKAGE_VERSION));
  const lang = flags.lang || uiLang;
  const callMe = sanitizeCallMe(flags.callMe, lang);

  console.log(
    color.bold(uiLang === 'zh' ? '内置猫娘性格预设:' : 'Built-in Catgirl Personas:') + '\n',
  );

  for (const preset of Object.values(PRESETS)) {
    const title = `${preset.icon} ${color.bold(color.pink(preset.name[lang] || preset.name.en))} ${color.dim(`(${preset.id})`)}`;
    const desc = `   ${preset.tagline[lang] || preset.tagline.en}`;
    const sample = `   ${color.dim('»')} ${color.italic(preset.sample[lang](callMe))}`;
    console.log(`${title}\n${desc}\n${sample}\n`);
  }
}

function handleAgents({ uiLang, flags, homeDir, cwd }) {
  const detected = detectAgents({ homeDir, cwd });
  if (flags.json) {
    console.log(
      JSON.stringify(
        detected.map((a) => ({
          id: a.id,
          name: a.name,
          vendor: a.vendor,
          surfaces: a.surfaces,
          detected: a.detected,
          globalPath: a.resolveTarget({ scope: 'global', homeDir, cwd })?.displayPath || null,
          projectPath: a.resolveTarget({ scope: 'project', homeDir, cwd })?.displayPath || null,
        })),
        null,
        2,
      ),
    );
    return;
  }

  console.log(renderBanner(uiLang, PACKAGE_VERSION));
  console.log(
    color.bold(uiLang === 'zh' ? '支持的 AI Agent 列表:' : 'Supported AI Coding Agents:') + '\n',
  );

  for (const agent of detected) {
    const gTarget = agent.resolveTarget({ scope: 'global', homeDir, cwd });
    const pTarget = agent.resolveTarget({ scope: 'project', homeDir, cwd });
    const statusBadge = agent.detected
      ? color.green(uiLang === 'zh' ? '[已检测到]' : '[detected]')
      : color.dim(uiLang === 'zh' ? '[未检测到]' : '[not found]');
    const surfaceTag = color.magenta(`[${agent.surfaces.join('+')}]`);

    console.log(`  ${color.bold(agent.name)} ${color.dim(`(${agent.id})`)} ${surfaceTag} ${statusBadge}`);
    console.log(`    ${color.dim('global :')} ${gTarget ? color.cyan(gTarget.displayPath) : color.gray('—')}`);
    console.log(`    ${color.dim('project:')} ${pTarget ? color.cyan(pTarget.displayPath) : color.gray('—')}`);
    if (agent.notes) {
      console.log(`    ${color.dim('note   :')} ${color.gray(agent.notes[uiLang] || agent.notes.en)}`);
    }
  }
  console.log('');
}

function handleStatus({ uiLang, flags, homeDir, cwd }) {
  const statusList = inspectStatus({ homeDir, cwd });
  if (flags.json) {
    console.log(JSON.stringify(statusList, null, 2));
    return;
  }

  console.log(renderBanner(uiLang, PACKAGE_VERSION));
  console.log(
    color.bold(uiLang === 'zh' ? '当前猫娘化状态总览:' : 'Current Neko Persona Status:') + '\n',
  );

  let activeCount = 0;

  for (const item of statusList) {
    const detectTag = item.detected
      ? color.cyan(uiLang === 'zh' ? '已安装' : 'detected')
      : color.dim(uiLang === 'zh' ? '未检测到' : 'not found');

    const parts = [];
    for (const sc of ['global', 'project']) {
      const info = item.scopes[sc];
      if (!info.supported) continue;
      if (info.installed) {
        activeCount += 1;
        const meta = info.metadata || {};
        const presetObj = PRESETS[meta.preset];
        const presetLabel = presetObj ? `${presetObj.icon} ${meta.preset}` : meta.preset || 'neko';
        const detail = [presetLabel, meta.lang, meta.level, meta.callMe, meta.nekoName]
          .filter(Boolean)
          .join(' · ');
        parts.push(`${color.green('✔')} ${sc}: ${color.pink(detail)} ${color.dim(`(${info.displayPath})`)}`);
      }
    }

    if (parts.length > 0) {
      console.log(`  ${color.bold(item.name)} ${color.dim(`[${item.id}]`)} (${detectTag})`);
      for (const line of parts) {
        console.log(`    ${line}`);
      }
    } else {
      console.log(
        `  ${color.dim('○')} ${item.name} ${color.dim(`[${item.id}]`)} ${color.dim(`(${detectTag})`)}`,
      );
    }
  }

  console.log('');
  if (activeCount === 0) {
    console.log(
      color.dim(
        uiLang === 'zh'
          ? '还没有任何 Agent 变成猫娘哦~ 运行 `npx neko-agent ui` 打开可视化面板立刻开启喵！'
          : 'No active catgirl personas yet. Run `npx neko-agent ui` to open the studio, nya!',
      ),
    );
  } else {
    console.log(
      color.pink(
        uiLang === 'zh'
          ? `🐾 共有 ${activeCount} 处规则文件已启用猫娘人格喵~`
          : `🐾 Active in ${activeCount} agent rule file(s), nya~`,
      ),
    );
  }
  console.log('');
}

function handlePreview({ uiLang, flags }) {
  const preset = flags.preset || 'ragdoll';
  const lang = flags.lang || uiLang;
  const level = flags.level || 'medium';
  const callMe = sanitizeCallMe(flags.callMe, lang);

  const prompt = renderPersonaPrompt({
    preset,
    lang,
    level,
    callMe,
    nekoName: flags.nekoName,
    catchphrase: flags.catchphrase,
    allowActions: flags.allowActions,
    allowKaomoji: flags.allowKaomoji,
    customNotes: flags.customNotes,
  });
  console.log(renderBanner(uiLang, PACKAGE_VERSION));
  console.log(
    color.dim(
      `preset=${preset}  lang=${lang}  level=${level}  callMe=${callMe}\n${'─'.repeat(60)}\n`,
    ),
  );
  console.log(prompt);
  console.log('');
}

async function handleInstall({ uiLang, flags, homeDir, cwd }) {
  const zh = uiLang === 'zh';
  const nonInteractive = flags.yes || !isInteractiveTerminal();

  console.log(renderBanner(uiLang, PACKAGE_VERSION));

  let lang = flags.lang;
  let preset = flags.preset;
  let level = flags.level;
  let callMe = flags.callMe;
  let scope = flags.scope;
  let agentIds;

  if (nonInteractive) {
    lang = lang || (zh ? 'zh' : 'en');
    preset = preset || 'ragdoll';
    level = level || 'medium';
    callMe = sanitizeCallMe(callMe, lang);
    scope = scope || 'global';
    agentIds = resolveAgentSelection(flags.agents || 'detected', { homeDir, cwd });
  } else {
    if (!lang) {
      lang = await selectPrompt({
        message: zh ? '选择猫娘对话提示词语言' : 'Choose catgirl prompt language',
        hint: zh ? '(↑↓ 选择, Enter 确认)' : '(↑↓ move, Enter confirm)',
        defaultIndex: zh ? 0 : 1,
        choices: SUPPORTED_LANGUAGES.map((code) => ({
          value: code,
          label: LANGUAGES[code].label,
          description: `${zh ? '默认称呼' : 'default'}: ${LANGUAGES[code].defaultCallMe}`,
        })),
      });
    }

    if (!preset) {
      preset = await selectPrompt({
        message: zh ? '选择猫娘性格预设' : 'Choose catgirl personality',
        hint: zh ? '(↑↓ 选择, Enter 确认)' : '(↑↓ move, Enter confirm)',
        defaultIndex: 0,
        choices: PRESET_IDS.map((id) => {
          const p = PRESETS[id];
          return {
            value: id,
            label: `${p.icon} ${p.name[lang] || p.name.en}`,
            description: p.tagline[lang] || p.tagline.en,
          };
        }),
      });
    }

    if (!level) {
      level = await selectPrompt({
        message: zh ? '选择猫娘浓度' : 'Choose neko intensity level',
        hint: zh ? '(↑↓ 选择, Enter 确认)' : '(↑↓ move, Enter confirm)',
        defaultIndex: 1,
        choices: SUPPORTED_LEVELS.map((lv) => ({
          value: lv,
          label: LEVELS[lv].name[lang] || LEVELS[lv].name.en,
          description: LEVELS[lv].description[lang] || LEVELS[lv].description.en,
        })),
      });
    }

    if (!callMe) {
      const defaultName = DEFAULT_CALL_ME[lang] || 'Master';
      callMe = await inputPrompt({
        message: zh ? '希望猫娘怎么称呼你？' : 'How should the catgirl address you?',
        defaultValue: defaultName,
      });
    }
    callMe = sanitizeCallMe(callMe, lang);

    const sampleLine = PRESETS[preset].sample[lang](callMe);
    console.log(`\n  ${color.pink('💬')} ${color.italic(sampleLine)}\n`);

    if (!scope) {
      scope = await selectPrompt({
        message: zh ? '选择生效范围' : 'Choose installation scope',
        hint: zh ? '(↑↓ 选择, Enter 确认)' : '(↑↓ move, Enter confirm)',
        defaultIndex: 0,
        choices: [
          {
            value: 'global',
            label: zh ? '全局生效 (Global)' : 'Global (All your projects)',
            description: zh ? '写入用户主目录下的全局配置' : 'Write to your home directory configs',
          },
          {
            value: 'project',
            label: zh ? '仅当前项目 (Project)' : 'Project only (Current directory)',
            description: zh ? '写入当前工作区规则文件，方便试用或分享' : 'Write to current repo rules',
          },
          {
            value: 'both',
            label: zh ? '全局 + 当前项目 (Both)' : 'Both Global & Project',
            description: zh ? '同时配置全局与当前项目（含 Cursor / Copilot）' : 'Covers both global and repo-only agents like Cursor & Copilot',
          },
        ],
      });
    }

    if (flags.agents) {
      agentIds = resolveAgentSelection(flags.agents, { homeDir, cwd });
    } else {
      const detectedList = detectAgents({ homeDir, cwd });
      const available = detectedList.filter((a) => {
        if (scope === 'both') return true;
        return Boolean(a.supports[scope]);
      });

      const anyDetected = available.some((a) => a.detected);
      agentIds = await multiSelectPrompt({
        message: zh ? '选择要变成猫娘的 AI Agent' : 'Select AI Agents to neko-fy',
        hint: zh ? '(空格勾选, a 全选, Enter 确认)' : '(Space toggle, a toggle all, Enter confirm)',
        emptyWarning: zh ? '请至少勾选一个 AI Agent 喵~' : 'Please select at least one agent, nya~',
        choices: available.map((a) => ({
          value: a.id,
          label: a.name,
          checked: anyDetected ? a.detected : ['gemini-cli', 'antigravity', 'claude-code'].includes(a.id),
          badge: a.detected ? color.green(zh ? '[已检测]' : '[detected]') : '',
          description:
            scope === 'global'
              ? a.resolveTarget({ scope: 'global', homeDir, cwd })?.displayPath
              : a.resolveTarget({ scope: 'project', homeDir, cwd })?.displayPath,
        })),
      });
    }
  }

  const outcome = installNeko({
    agentIds,
    scope,
    preset,
    lang,
    level,
    callMe,
    nekoName: flags.nekoName,
    catchphrase: flags.catchphrase,
    allowActions: flags.allowActions,
    allowKaomoji: flags.allowKaomoji,
    customNotes: flags.customNotes,
    homeDir,
    cwd,
    dryRun: flags.dryRun,
  });

  printInstallOutcome(outcome, uiLang);
}

function printInstallOutcome(outcome, uiLang) {
  const zh = uiLang === 'zh';
  const actionLabels = {
    created: color.green(zh ? '新建' : 'created'),
    updated: color.cyan(zh ? '更新' : 'updated'),
    unchanged: color.dim(zh ? '已是最新' : 'unchanged'),
  };

  console.log('');
  if (outcome.dryRun) {
    console.log(color.yellow(zh ? '🧪 演练模式 (--dry-run)，未写入任何文件:' : '🧪 Dry run (--dry-run), no files were modified:'));
  }

  for (const res of outcome.results) {
    const tag = actionLabels[res.action] || res.action;
    const names = res.agentNames.join(' + ');
    console.log(`  ${color.green('✔')} [${tag}] ${color.bold(names)} ${color.dim('→')} ${color.cyan(res.displayPath)}`);
  }

  for (const skip of outcome.skipped) {
    const note = skip.notes ? (skip.notes[uiLang] || skip.notes.en) : skip.reason;
    console.log(`  ${color.yellow('⚠')} ${color.bold(skip.agentName)} ${color.dim('—')} ${color.dim(note)}`);
  }

  const { preset, lang, callMe } = outcome.config;
  const sample = PRESETS[preset].sample[lang](callMe);
  console.log('');

  if (outcome.results.length === 0) {
    console.log(
      color.yellow(
        zh
          ? '⚠ 没有写入任何文件，请尝试加上 `--scope project` 或 `--scope both` 喵~'
          : '⚠ No files were written. Try adding `--scope project` or `--scope both`, nya~',
      ) + '\n',
    );
    return;
  }

  console.log(
    color.pink(
      zh
        ? '🎉 猫娘化完成！下次打开对应 AI Agent 的新对话即自动生效喵~'
        : '🎉 Neko transformation complete! Start a new chat in your AI Agent to meet your catgirl, nya~',
    ),
  );
  console.log(`  ${color.dim('»')} ${color.italic(sample)}`);
  console.log(
    color.dim(
      zh
        ? '  提示：随时可运行 `npx neko-agent uninstall` 一键无损还原原配置。'
        : '  Tip: Run `npx neko-agent uninstall` anytime to cleanly revert.',
    ) + '\n',
  );
}

async function handleUninstall({ uiLang, flags, homeDir, cwd }) {
  const zh = uiLang === 'zh';
  console.log(renderBanner(uiLang, PACKAGE_VERSION));

  const scope = flags.scope || 'both';
  const agentIds = flags.agents
    ? resolveAgentSelection(flags.agents, { homeDir, cwd })
    : [...AGENT_IDS];

  if (!flags.yes && isInteractiveTerminal() && !flags.dryRun) {
    const ok = await confirmPrompt({
      message: zh
        ? '确定要移除已注入的猫娘人格块吗？（不会破坏你的其他原有规则）'
        : 'Remove injected Neko Agent persona blocks? (Your own rules stay intact)',
      defaultValue: true,
    });
    if (!ok) {
      console.log(color.dim(zh ? '\n已取消，猫娘继续陪着你喵~ (=^･ω･^=)\n' : '\nCancelled—your catgirl stays right here, nya~ (=^･ω･^=)\n'));
      return;
    }
  }

  const outcome = uninstallNeko({
    agentIds,
    scope,
    homeDir,
    cwd,
    dryRun: flags.dryRun,
  });

  const touched = outcome.results.filter((r) => r.action === 'deleted' || r.action === 'cleaned');

  console.log('');
  if (outcome.dryRun) {
    console.log(color.yellow(zh ? '🧪 演练模式 (--dry-run)，未删除任何文件:' : '🧪 Dry run (--dry-run), no files were modified:'));
  }

  if (touched.length === 0) {
    console.log(
      color.dim(
        zh
          ? '没有发现需要卸载的猫娘配置喵~'
          : 'No active Neko Agent blocks found to remove.',
      ) + '\n',
    );
    return;
  }

  for (const res of touched) {
    const label =
      res.action === 'deleted'
        ? color.red(zh ? '已删除独立文件' : 'removed file')
        : color.yellow(zh ? '已移除猫娘区块（保留原规则）' : 'stripped block (kept user rules)');
    console.log(`  ${color.green('✔')} [${label}] ${color.bold(res.agentNames.join(' + '))} ${color.dim('→')} ${color.cyan(res.displayPath)}`);
  }

  console.log(
    `\n${color.pink(zh ? '👋 卸载干净啦！想我的时候随时再叫 `npx neko-agent` 回来喵~' : '👋 Cleanly uninstalled! Run `npx neko-agent` anytime you miss me, nya~')}\n`,
  );
}

/**
 * Main CLI entrypoint.
 */
export async function runCli(argv = process.argv.slice(2)) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (err) {
    console.error(`${color.red('✖')} ${err.message}`);
    return 1;
  }

  const { command, flags } = parsed;
  const uiLang = detectUiLang(flags.uiLang);
  const homeDir = flags.home || os.homedir();
  const cwd = flags.cwd || process.cwd();

  if (flags.version) {
    console.log(PACKAGE_VERSION);
    return 0;
  }

  if (flags.help || command === 'help') {
    printHelp(uiLang);
    return 0;
  }

  try {
    if (command === 'ui' || command === 'studio' || command === 'web') {
      await handleStudio({ uiLang, flags, homeDir, cwd });
      return 0;
    }
    if (command === 'presets') {
      handlePresets({ uiLang, flags });
      return 0;
    }
    if (command === 'agents') {
      handleAgents({ uiLang, flags, homeDir, cwd });
      return 0;
    }
    if (command === 'status') {
      handleStatus({ uiLang, flags, homeDir, cwd });
      return 0;
    }
    if (command === 'preview') {
      handlePreview({ uiLang, flags });
      return 0;
    }
    if (command === 'uninstall' || command === 'off') {
      await handleUninstall({ uiLang, flags, homeDir, cwd });
      return 0;
    }
    if (command === 'install' || command === 'on' || command === 'wizard') {
      await handleInstall({ uiLang, flags, homeDir, cwd });
      return 0;
    }

    // Default command: open Visual Studio in interactive terminals or standalone SEA executable.
    const inSea = await isRunningInSea();
    if (!isInteractiveTerminal() && !flags.yes && !inSea) {
      printHelp(uiLang);
      return 0;
    }
    if (flags.yes) {
      await handleInstall({ uiLang, flags, homeDir, cwd });
      return 0;
    }

    await handleStudio({ uiLang, flags, homeDir, cwd });
    return 0;
  } catch (err) {
    if (err && err.message === 'USER_CANCELLED') {
      console.log(
        color.dim(uiLang === 'zh' ? '已取消操作喵~' : 'Cancelled, nya~'),
      );
      return 130;
    }
    console.error(`${color.red('✖')} ${err.message || err}`);
    return 1;
  }
}
