import readline from 'node:readline';

const USE_COLOR =
  !process.env.NO_COLOR &&
  (process.env.FORCE_COLOR === '1' || Boolean(process.stdout.isTTY));

const ANSI = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  pink: '\x1b[38;5;213m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  gray: '\x1b[90m',
  white: '\x1b[97m',
};

function wrap(code, text) {
  if (!USE_COLOR) return String(text);
  return `${code}${text}${ANSI.reset}`;
}

export const color = {
  bold: (s) => wrap(ANSI.bold, s),
  dim: (s) => wrap(ANSI.dim, s),
  italic: (s) => wrap(ANSI.italic, s),
  pink: (s) => wrap(ANSI.pink, s),
  magenta: (s) => wrap(ANSI.magenta, s),
  cyan: (s) => wrap(ANSI.cyan, s),
  green: (s) => wrap(ANSI.green, s),
  yellow: (s) => wrap(ANSI.yellow, s),
  red: (s) => wrap(ANSI.red, s),
  gray: (s) => wrap(ANSI.gray, s),
  white: (s) => wrap(ANSI.white, s),
};

export function detectUiLang(override) {
  if (override === 'zh' || override === 'en') return override;
  const envLang = (
    process.env.NEKO_UI_LANG ||
    process.env.LC_ALL ||
    process.env.LANG ||
    ''
  ).toLowerCase();
  if (envLang.startsWith('zh')) return 'zh';
  try {
    const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
    if (intlLocale.startsWith('zh')) return 'zh';
  } catch {
    // Ignore Intl errors on stripped runtimes
  }
  return 'en';
}

export function renderBanner(uiLang = 'en', version = '1.0.0') {
  const subtitle =
    uiLang === 'zh'
      ? '一键让你的 AI Agent 化身可爱又靠谱的猫娘 🐾'
      : 'One command to turn any AI Agent into an adorable, capable catgirl 🐾';

  const art = [
    color.pink('   /\\_/\\   ') + color.bold(color.pink('neko-agent')) + ' ' + color.dim(`v${version}`),
    color.pink('  ( o.o )  ') + color.cyan(subtitle),
    color.pink('   > ^ <   ') + color.dim('Antigravity · Claude · Codex · Cursor · Gemini · Copilot · +8'),
  ];
  return `\n${art.join('\n')}\n`;
}

export function isInteractiveTerminal() {
  return Boolean(process.stdin.isTTY && process.stdout.isTTY);
}

/**
 * Interactive single-choice list with arrow-key navigation.
 */
export async function selectPrompt({ message, choices, defaultIndex = 0, hint = '' }) {
  if (!isInteractiveTerminal()) {
    return choices[defaultIndex]?.value;
  }

  let index = Math.max(0, Math.min(defaultIndex, choices.length - 1));
  let renderedLines = 0;

  const render = (done = false) => {
    if (renderedLines > 0) {
      process.stdout.write(`\x1b[${renderedLines}A\x1b[0J`);
    }

    const lines = [];
    if (done) {
      const chosen = choices[index];
      lines.push(
        `${color.green('✔')} ${color.bold(message)} ${color.pink(chosen.label)}`,
      );
    } else {
      lines.push(`${color.pink('?')} ${color.bold(message)}${hint ? ' ' + color.dim(hint) : ''}`);
      for (let i = 0; i < choices.length; i += 1) {
        const c = choices[i];
        const active = i === index;
        const pointer = active ? color.pink('❯') : ' ';
        const label = active ? color.bold(color.pink(c.label)) : c.label;
        const desc = c.description ? ` ${color.dim(c.description)}` : '';
        lines.push(`  ${pointer} ${label}${desc}`);
      }
    }

    process.stdout.write(`${lines.join('\n')}\n`);
    renderedLines = lines.length;
  };

  return new Promise((resolve, reject) => {
    readline.emitKeypressEvents(process.stdin);
    const wasRaw = process.stdin.isRaw;
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdout.write('\x1b[?25l');

    const cleanup = () => {
      process.stdin.removeListener('keypress', onKeypress);
      if (process.stdin.isTTY) {
        process.stdin.setRawMode(Boolean(wasRaw));
      }
      process.stdin.pause();
      process.stdout.write('\x1b[?25h');
    };

    const onKeypress = (_str, key) => {
      if (!key) return;
      if (key.ctrl && key.name === 'c') {
        cleanup();
        process.stdout.write('\n');
        reject(new Error('USER_CANCELLED'));
        return;
      }
      if (key.name === 'up' || key.name === 'k') {
        index = (index - 1 + choices.length) % choices.length;
        render(false);
      } else if (key.name === 'down' || key.name === 'j') {
        index = (index + 1) % choices.length;
        render(false);
      } else if (key.name === 'return' || key.name === 'enter') {
        render(true);
        cleanup();
        resolve(choices[index].value);
      }
    };

    process.stdin.on('keypress', onKeypress);
    render(false);
  });
}

/**
 * Interactive multi-select checkbox list with arrow keys, Space toggle, and 'a' toggle-all.
 */
export async function multiSelectPrompt({
  message,
  choices,
  hint = '',
  emptyWarning = 'Select at least one item',
}) {
  if (!isInteractiveTerminal()) {
    return choices.filter((c) => c.checked).map((c) => c.value);
  }

  let index = 0;
  const selected = new Set(
    choices.filter((c) => c.checked).map((c) => c.value),
  );
  let warning = '';
  let renderedLines = 0;

  const render = (done = false) => {
    if (renderedLines > 0) {
      process.stdout.write(`\x1b[${renderedLines}A\x1b[0J`);
    }

    const lines = [];
    if (done) {
      const picked = choices.filter((c) => selected.has(c.value)).map((c) => c.label);
      lines.push(
        `${color.green('✔')} ${color.bold(message)} ${color.pink(picked.join(', '))}`,
      );
    } else {
      lines.push(`${color.pink('?')} ${color.bold(message)}${hint ? ' ' + color.dim(hint) : ''}`);
      for (let i = 0; i < choices.length; i += 1) {
        const c = choices[i];
        const active = i === index;
        const isChecked = selected.has(c.value);
        const pointer = active ? color.pink('❯') : ' ';
        const box = isChecked ? color.green('◉') : color.dim('◯');
        const label = active ? color.bold(c.label) : c.label;
        const badge = c.badge ? ` ${c.badge}` : '';
        const desc = c.description ? ` ${color.dim(c.description)}` : '';
        lines.push(`  ${pointer} ${box} ${label}${badge}${desc}`);
      }
      if (warning) {
        lines.push(`  ${color.yellow('⚠ ' + warning)}`);
      }
    }

    process.stdout.write(`${lines.join('\n')}\n`);
    renderedLines = lines.length;
  };

  return new Promise((resolve, reject) => {
    readline.emitKeypressEvents(process.stdin);
    const wasRaw = process.stdin.isRaw;
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdout.write('\x1b[?25l');

    const cleanup = () => {
      process.stdin.removeListener('keypress', onKeypress);
      if (process.stdin.isTTY) {
        process.stdin.setRawMode(Boolean(wasRaw));
      }
      process.stdin.pause();
      process.stdout.write('\x1b[?25h');
    };

    const onKeypress = (_str, key) => {
      if (!key) return;
      if (key.ctrl && key.name === 'c') {
        cleanup();
        process.stdout.write('\n');
        reject(new Error('USER_CANCELLED'));
        return;
      }
      if (key.name === 'up' || key.name === 'k') {
        index = (index - 1 + choices.length) % choices.length;
        warning = '';
        render(false);
      } else if (key.name === 'down' || key.name === 'j') {
        index = (index + 1) % choices.length;
        warning = '';
        render(false);
      } else if (key.name === 'space') {
        const val = choices[index].value;
        if (selected.has(val)) selected.delete(val);
        else selected.add(val);
        warning = '';
        render(false);
      } else if (key.name === 'a') {
        if (selected.size === choices.length) {
          selected.clear();
        } else {
          for (const c of choices) selected.add(c.value);
        }
        warning = '';
        render(false);
      } else if (key.name === 'return' || key.name === 'enter') {
        if (selected.size === 0) {
          warning = emptyWarning;
          render(false);
          return;
        }
        render(true);
        cleanup();
        resolve(choices.filter((c) => selected.has(c.value)).map((c) => c.value));
      }
    };

    process.stdin.on('keypress', onKeypress);
    render(false);
  });
}

/**
 * IME-friendly text prompt (works smoothly with Chinese/Japanese input methods on Windows & macOS).
 */
export async function inputPrompt({ message, defaultValue = '' }) {
  if (!isInteractiveTerminal()) {
    return defaultValue;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const promptText = `${color.pink('?')} ${color.bold(message)} ${color.dim(`(${defaultValue})`)} `;

  return new Promise((resolve, reject) => {
    let settled = false;
    rl.on('SIGINT', () => {
      if (!settled) {
        settled = true;
        rl.close();
        process.stdout.write('\n');
        reject(new Error('USER_CANCELLED'));
      }
    });

    rl.question(promptText, (answer) => {
      if (!settled) {
        settled = true;
        rl.close();
        const trimmed = answer.trim();
        resolve(trimmed.length > 0 ? trimmed : defaultValue);
      }
    });
  });
}

/**
 * Simple Y/n confirmation prompt.
 */
export async function confirmPrompt({ message, defaultValue = true }) {
  if (!isInteractiveTerminal()) {
    return defaultValue;
  }
  const hint = defaultValue ? 'Y/n' : 'y/N';
  const raw = await inputPrompt({ message, defaultValue: hint });
  const normalized = raw.trim().toLowerCase();
  if (normalized === hint.toLowerCase() || normalized === '') {
    return defaultValue;
  }
  return normalized === 'y' || normalized === 'yes';
}
