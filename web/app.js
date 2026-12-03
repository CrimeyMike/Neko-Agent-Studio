const I18N = {
  zh: {
    subtitle: '可视化设定猫娘人格，一键应用到你的 AI Agent',
    flowStep1: '挑选猫娘性格',
    flowStep2: '定制称呼与浓度',
    flowStep3: '一键发布到桌面端 & CLI',
    btnCopyCli: '复制命令',
    copiedCli: '已复制一键 CLI 命令喵~ 🐾',
    footerTag: '零依赖本地运行 · 100% 安全无损可还原',
    step1Title: '选择猫娘性格',
    step1Hint: '点击卡片即时切换语气与主题色',
    step2Title: '快捷定制猫娘设定',
    step2Hint: '右侧实时预览对话效果与规则源码',
    step3Title: '选择 AI Agent（桌面端 & CLI）并一键应用',
    promptLangLabel: '对话语言',
    levelLabel: '猫娘浓度',
    callMeLabel: '对你的专属称呼',
    nekoNameLabel: '猫娘昵称（可选）',
    nekoNamePlaceholder: '例如：雪球 / 小橘 / Mochi',
    catchphraseLabel: '自定义口癖 / 语尾（可选）',
    catchphrasePlaceholder: '留空使用性格默认（如 喵~）',
    expressionLabel: '表达细节开关',
    allowActionsText: '允许猫耳/尾巴动作描写 *(晃尾巴)*',
    allowKaomojiText: '允许可爱颜文字 (=^･ω･^=)',
    customNotesLabel: '额外补充设定（可选）',
    customNotesPlaceholder: '例如：每次修完 Bug 后提醒我喝口水休息一下；解释技术概念尽量简洁清晰。',
    scopeLabel: '生效范围',
    scopeGlobal: '全局 (Global)',
    scopeProject: '项目 (Project)',
    scopeBoth: '全局 + 项目',
    cwdLabel: '目标项目目录 (Project Path)',
    btnDetected: '已检测',
    btnDesktop: '桌面端',
    btnCli: 'CLI',
    btnAll: '全选',
    btnClear: '清空',
    filterAll: '✨ 全部',
    filterDesktop: '🖥️ 桌面端 / IDE',
    filterCli: '⌨️ 终端 CLI',
    badgeDesktop: '🖥️ 桌面端',
    badgeCli: '⌨️ CLI',
    quickApplyTitle: '立即一键应用到此 Agent',
    quickApplyBtn: '⚡ 应用',
    btnRefresh: '刷新',
    dryRunText: '🧪 仅演练预览 (Dry Run，不改文件)',
    btnUninstall: '一键还原',
    btnApply: (n) => `一键应用到 ${n} 个 Agent`,
    btnApplyEmpty: '请先勾选 Agent',
    btnApplyDry: (n) => `演练预览 (${n} 个 Agent)`,
    livePreview: '实时预览',
    guardrailNote:
      '🛡️ 已内置工程护栏：源代码、命令、JSON、路径与报错原文始终保持 100% 专业干净，绝不乱插“喵”。',
    promptCardTitle: '📄 生成的 Agent 规则提示词',
    promptCardTip:
      '一键应用会自动写入对应 Agent 规则文件；也可以直接复制粘贴到网页版 Gemini / ChatGPT / Claude。',
    btnCopy: '复制提示词',
    copied: '已复制猫娘提示词喵~ 📋',
    activeSummary: (n) => (n > 0 ? `已猫娘化 ${n} 处配置` : '尚未启用猫娘'),
    detectedBadge: '已检测到',
    notSupportedGlobal: '仅支持项目级',
    bubbleUser: '你',
    bubbleNeko: '猫娘 Agent',
    applyDone: '✨ 猫娘设定已一键应用喵！',
    applyDryDone: '🧪 演练完成（未修改磁盘文件）',
    uninstallDone: '🧹 已无损还原原配置喵~',
    receiptApplyTitle: '✨ 应用回执',
    receiptDryTitle: '🧪 演练计划（未写入文件）',
    receiptUninstallTitle: '🧹 还原回执',
    receiptApplyTip: '🐾 下次在对应 AI Agent 开启新对话或写代码时，猫娘语气就会自动生效啦！',
    receiptUninstallTip: '👋 已干净剥离猫娘区块并完整保留你的原有规则。',
    receiptNoChange: '没有发现需要修改或还原的文件喵~',
    actionLabels: {
      created: '新建',
      updated: '更新',
      unchanged: '已是最新',
      deleted: '已删除独立文件',
      cleaned: '已移除猫娘区块',
    },
    levelShort: { light: '微甜', medium: '标准', full: '全糖' },
    notesPresets: [
      '每次修完 Bug 后温馨提醒我喝口水休息一下',
      '回答尽量简短直接，少说废话',
      '遇到报错先给根因再给修复代码',
    ],
  },
  en: {
    subtitle: 'Visual studio to customize your catgirl persona and apply to AI Agents in one click',
    flowStep1: 'Pick Personality',
    flowStep2: 'Tune Voice & Style',
    flowStep3: 'Apply to Desktop & CLI',
    btnCopyCli: 'Copy CLI',
    copiedCli: 'One-line CLI command copied, nya~ 🐾',
    footerTag: 'Zero-dependency local studio · 100% lossless & reversible',
    step1Title: 'Choose Catgirl Personality',
    step1Hint: 'Click a card to switch voice and accent theme',
    step2Title: 'Customize Persona Settings',
    step2Hint: 'Live dialogue & rule preview updates as you type',
    step3Title: 'Select AI Agents (Desktop & CLI) & Apply',
    promptLangLabel: 'Prompt Language',
    levelLabel: 'Neko Intensity',
    callMeLabel: 'How She Calls You',
    nekoNameLabel: 'Catgirl Name (Optional)',
    nekoNamePlaceholder: 'e.g. Mochi / Luna / Yuki',
    catchphraseLabel: 'Custom Catchphrase (Optional)',
    catchphrasePlaceholder: 'Leave empty for preset default (e.g. nya~)',
    expressionLabel: 'Expression Toggles',
    allowActionsText: 'Allow ear/tail actions *(swishes tail)*',
    allowKaomojiText: 'Allow cute kaomoji (=^･ω･^=)',
    customNotesLabel: 'Extra Custom Notes (Optional)',
    customNotesPlaceholder: 'e.g. Remind me to hydrate after fixing a bug; keep answers concise.',
    scopeLabel: 'Install Scope',
    scopeGlobal: 'Global',
    scopeProject: 'Project',
    scopeBoth: 'Global + Project',
    cwdLabel: 'Target Project Directory',
    btnDetected: 'Detected',
    btnDesktop: 'Desktop',
    btnCli: 'CLI',
    btnAll: 'Select All',
    btnClear: 'Clear',
    filterAll: '✨ All',
    filterDesktop: '🖥️ Desktop / IDE',
    filterCli: '⌨️ Terminal CLI',
    badgeDesktop: '🖥️ Desktop',
    badgeCli: '⌨️ CLI',
    quickApplyTitle: 'One-click apply to this agent',
    quickApplyBtn: '⚡ Apply',
    btnRefresh: 'Refresh',
    dryRunText: '🧪 Dry Run (preview file changes without writing)',
    btnUninstall: 'Revert All',
    btnApply: (n) => `Apply to ${n} Agent${n === 1 ? '' : 's'}`,
    btnApplyEmpty: 'Select an Agent',
    btnApplyDry: (n) => `Dry Run (${n} Agent${n === 1 ? '' : 's'})`,
    livePreview: 'Live Preview',
    guardrailNote:
      '🛡️ Built-in engineering guardrails: source code, commands, JSON, paths, and errors stay 100% clean and professional.',
    promptCardTitle: '📄 Generated Agent Rule Prompt',
    promptCardTip:
      'One-click apply writes directly to your agents; or copy this prompt for web Gemini / ChatGPT / Claude.',
    btnCopy: 'Copy Prompt',
    copied: 'Prompt copied to clipboard, nya~ 📋',
    activeSummary: (n) => (n > 0 ? `${n} active config${n === 1 ? '' : 's'}` : 'Not active yet'),
    detectedBadge: 'Detected',
    notSupportedGlobal: 'Project scope only',
    bubbleUser: 'You',
    bubbleNeko: 'Neko Agent',
    applyDone: '✨ Neko persona applied, nya!',
    applyDryDone: '🧪 Dry run complete (no files written)',
    uninstallDone: '🧹 Cleanly reverted original configs, nya~',
    receiptApplyTitle: '✨ Applied Successfully',
    receiptDryTitle: '🧪 Dry-Run Plan (No Disk Writes)',
    receiptUninstallTitle: '🧹 Revert Summary',
    receiptApplyTip: '🐾 Start a new chat in your AI Agent to experience your catgirl persona!',
    receiptUninstallTip: '👋 Removed managed blocks while preserving all your existing rules.',
    receiptNoChange: 'No matching files needed changes, nya~',
    actionLabels: {
      created: 'created',
      updated: 'updated',
      unchanged: 'up to date',
      deleted: 'removed file',
      cleaned: 'stripped block',
    },
    levelShort: { light: 'Light', medium: 'Medium', full: 'Full' },
    notesPresets: [
      'Remind me to drink water after fixing bugs',
      'Keep explanations concise and bullet-pointed',
      'Always summarize root cause before showing the fix',
    ],
  },
};

const QUICK_CHIPS = {
  callMe: {
    zh: ['主人', '前辈', '老板', '哥哥', '姐姐', '老师'],
    en: ['Master', 'Senpai', 'Boss', 'Captain', 'Chief'],
    ja: ['ご主人様', '先輩', 'マスター', 'ボス'],
  },
  nekoName: {
    zh: ['雪球', '小橘', '露娜', '奶糖', '墨墨'],
    en: ['Mochi', 'Luna', 'Neko', 'Yuki', 'Cinnamon'],
    ja: ['もち', 'ルナ', 'ゆき', 'みかん'],
  },
  catchphrase: {
    zh: ['喵~', '呜喵', '咪呜~', '喵呜'],
    en: ['nya~', 'mew~', 'purr~', 'mrow~'],
    ja: ['にゃ〜', 'みゃ〜', 'にゃん'],
  },
};

const state = {
  uiLang: 'zh',
  theme: 'light',
  surfaceFilter: 'all',
  serverData: null,
  selectedAgents: new Set(),
  form: {
    preset: 'ragdoll',
    lang: 'zh',
    level: 'medium',
    callMe: '主人',
    nekoName: '',
    catchphrase: '',
    allowActions: true,
    allowKaomoji: true,
    customNotes: '',
    scope: 'global',
    cwd: '',
    dryRun: false,
  },
  latestPrompt: '',
};

let previewTimer = null;

function t(key) {
  return I18N[state.uiLang][key];
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatDialogueHtml(raw) {
  let html = escapeHtml(raw);
  html = html.replace(/\*\(([^)]+)\)\*/g, '<span class="neko-action">*($1)*</span>');
  html = html.replace(/`([^`]+)`/g, '<span class="neko-kaomoji">$1</span>');
  return html;
}

function showToast(message, isError = false) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast${isError ? ' error' : ''}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

function applyAccentColor() {
  const preset = state.serverData?.presets?.find((p) => p.id === state.form.preset);
  if (preset?.accent) {
    document.documentElement.style.setProperty('--accent', preset.accent);
    document.documentElement.style.setProperty(
      '--accent-soft',
      `color-mix(in srgb, ${preset.accent} 15%, transparent)`,
    );
    document.documentElement.style.setProperty(
      '--accent-border',
      `color-mix(in srgb, ${preset.accent} 38%, transparent)`,
    );
  }
}

function applyStaticTranslations() {
  document.documentElement.lang = state.uiLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langSwitchBtn').textContent = state.uiLang === 'zh' ? 'EN' : '中';

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  }

  document.getElementById('nekoNameInput').placeholder = t('nekoNamePlaceholder');
  document.getElementById('catchphraseInput').placeholder = t('catchphrasePlaceholder');
  document.getElementById('customNotesInput').placeholder = t('customNotesPlaceholder');
  document.getElementById('bubbleUserLabel').textContent = t('bubbleUser');
}

function renderPresets() {
  const grid = document.getElementById('presetGrid');
  const presets = state.serverData?.presets || [];
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';

  grid.innerHTML = presets
    .map((p) => {
      const selected = p.id === state.form.preset;
      return `
        <button
          type="button"
          class="preset-card${selected ? ' selected' : ''}"
          data-preset="${p.id}"
          style="--card-accent: ${p.accent}"
        >
          <div class="preset-card-top">
            <span class="preset-icon">${p.icon}</span>
            <span class="preset-badge">${escapeHtml(p.badge[labelLang] || p.badge.en)}</span>
          </div>
          <div class="preset-name">${escapeHtml(p.name[labelLang] || p.name.en)}</div>
          <div class="preset-tagline">${escapeHtml(p.tagline[labelLang] || p.tagline.en)}</div>
          <span class="preset-check">✔</span>
        </button>
      `;
    })
    .join('');

  for (const btn of grid.querySelectorAll('.preset-card')) {
    btn.addEventListener('click', () => {
      state.form.preset = btn.dataset.preset;
      applyAccentColor();
      renderPresets();
      schedulePreview();
    });
  }
}

function renderSegmentedControls() {
  // Language segmented
  const langEl = document.getElementById('langSegmented');
  const langs = Object.values(state.serverData?.languages || {});
  langEl.innerHTML = langs
    .map(
      (l) => `
      <button type="button" class="seg-btn${state.form.lang === l.id ? ' active' : ''}" data-lang="${l.id}">
        ${escapeHtml(l.shortLabel)}
      </button>
    `,
    )
    .join('');

  for (const btn of langEl.querySelectorAll('.seg-btn')) {
    btn.addEventListener('click', () => {
      const prevDefault = state.serverData.languages[state.form.lang]?.defaultCallMe;
      const nextLang = btn.dataset.lang;
      state.form.lang = nextLang;
      if (!state.form.callMe || state.form.callMe === prevDefault) {
        state.form.callMe = state.serverData.languages[nextLang]?.defaultCallMe || '';
        document.getElementById('callMeInput').value = state.form.callMe;
      }
      renderSegmentedControls();
      renderQuickChips();
      schedulePreview();
    });
  }

  // Intensity level segmented
  const levelEl = document.getElementById('levelSegmented');
  const levels = ['light', 'medium', 'full'];
  const shortMap = t('levelShort');
  levelEl.innerHTML = levels
    .map(
      (lv) => `
      <button type="button" class="seg-btn${state.form.level === lv ? ' active' : ''}" data-level="${lv}">
        ${escapeHtml(shortMap[lv])}
      </button>
    `,
    )
    .join('');

  for (const btn of levelEl.querySelectorAll('.seg-btn')) {
    btn.addEventListener('click', () => {
      state.form.level = btn.dataset.level;
      renderSegmentedControls();
      schedulePreview();
    });
  }

  // Scope segmented
  const scopeEl = document.getElementById('scopeSegmented');
  const scopes = [
    { id: 'global', label: t('scopeGlobal') },
    { id: 'project', label: t('scopeProject') },
    { id: 'both', label: t('scopeBoth') },
  ];
  scopeEl.innerHTML = scopes
    .map(
      (sc) => `
      <button type="button" class="seg-btn${state.form.scope === sc.id ? ' active' : ''}" data-scope="${sc.id}">
        ${escapeHtml(sc.label)}
      </button>
    `,
    )
    .join('');

  for (const btn of scopeEl.querySelectorAll('.seg-btn')) {
    btn.addEventListener('click', () => {
      state.form.scope = btn.dataset.scope;
      document.getElementById('cwdGroup').classList.toggle('dimmed', state.form.scope === 'global');
      renderSegmentedControls();
      renderAgents();
      updateApplyButton();
    });
  }
  document.getElementById('cwdGroup').classList.toggle('dimmed', state.form.scope === 'global');
}

function renderQuickChips() {
  const promptLang = state.form.lang;
  const fillChips = (containerId, values, onPick) => {
    const el = document.getElementById(containerId);
    el.innerHTML = values
      .map((v) => `<button type="button" class="chip">${escapeHtml(v)}</button>`)
      .join('');
    for (const btn of el.querySelectorAll('.chip')) {
      btn.addEventListener('click', () => onPick(btn.textContent));
    }
  };

  fillChips('callMeChips', QUICK_CHIPS.callMe[promptLang] || QUICK_CHIPS.callMe.zh, (v) => {
    state.form.callMe = v;
    document.getElementById('callMeInput').value = v;
    schedulePreview();
  });

  fillChips('nekoNameChips', QUICK_CHIPS.nekoName[promptLang] || QUICK_CHIPS.nekoName.zh, (v) => {
    state.form.nekoName = v;
    document.getElementById('nekoNameInput').value = v;
    schedulePreview();
  });

  fillChips(
    'catchphraseChips',
    QUICK_CHIPS.catchphrase[promptLang] || QUICK_CHIPS.catchphrase.zh,
    (v) => {
      state.form.catchphrase = v;
      document.getElementById('catchphraseInput').value = v;
      schedulePreview();
    },
  );

  fillChips('notesChips', t('notesPresets'), (v) => {
    const current = state.form.customNotes.trim();
    const next = current ? `${current}\n- ${v}` : `- ${v}`;
    state.form.customNotes = next.slice(0, 400);
    document.getElementById('customNotesInput').value = state.form.customNotes;
    updateNotesCounter();
    schedulePreview();
  });
}

function updateNotesCounter() {
  document.getElementById('notesCounter').textContent = `${state.form.customNotes.length} / 400`;
}

function getAgentDisplayPath(agent, scope) {
  if (scope === 'global') {
    return agent.scopes.global.supported ? agent.scopes.global.displayPath : t('notSupportedGlobal');
  }
  if (scope === 'project') {
    return agent.scopes.project.displayPath;
  }
  const paths = [];
  if (agent.scopes.global.supported) paths.push(agent.scopes.global.displayPath);
  if (agent.scopes.project.supported) paths.push(agent.scopes.project.displayPath);
  return paths.join(' + ');
}

function renderActiveSummary() {
  const agents = state.serverData?.agents || [];
  let activeCount = 0;
  for (const a of agents) {
    if (a.scopes.global?.installed) activeCount += 1;
    if (a.scopes.project?.installed) activeCount += 1;
  }
  const pill = document.getElementById('activeSummaryPill');
  pill.classList.toggle('has-active', activeCount > 0);
  document.getElementById('activeSummaryText').textContent = t('activeSummary')(activeCount);
}

function renderSurfaceFilters() {
  const bar = document.getElementById('surfaceFilterBar');
  const agents = state.serverData?.agents || [];
  const desktopCount = agents.filter((a) => (a.surfaces || []).includes('desktop')).length;
  const cliCount = agents.filter((a) => (a.surfaces || []).includes('cli')).length;

  const tabs = [
    { id: 'all', label: t('filterAll'), count: agents.length },
    { id: 'desktop', label: t('filterDesktop'), count: desktopCount },
    { id: 'cli', label: t('filterCli'), count: cliCount },
  ];

  bar.innerHTML = tabs
    .map(
      (tab) => `
      <button type="button" class="filter-pill${state.surfaceFilter === tab.id ? ' active' : ''}" data-surface="${tab.id}">
        <span>${escapeHtml(tab.label)}</span>
        <span class="filter-count">${tab.count}</span>
      </button>
    `,
    )
    .join('');

  for (const btn of bar.querySelectorAll('.filter-pill')) {
    btn.addEventListener('click', () => {
      state.surfaceFilter = btn.dataset.surface;
      renderSurfaceFilters();
      renderAgents();
    });
  }
}

function renderAgents() {
  const grid = document.getElementById('agentGrid');
  const allAgents = state.serverData?.agents || [];
  const agents =
    state.surfaceFilter === 'all'
      ? allAgents
      : allAgents.filter((a) => (a.surfaces || []).includes(state.surfaceFilter));
  const presetsById = Object.fromEntries((state.serverData?.presets || []).map((p) => [p.id, p]));

  grid.innerHTML = agents
    .map((a) => {
      const selected = state.selectedAgents.has(a.id);
      const unsupported = state.form.scope === 'global' && !a.scopes.global.supported;
      const surfaces = a.surfaces || [];

      const installedScopes = [];
      if (a.scopes.global?.installed) installedScopes.push({ sc: 'global', meta: a.scopes.global.metadata });
      if (a.scopes.project?.installed) installedScopes.push({ sc: 'project', meta: a.scopes.project.metadata });

      const surfaceBadges = [
        surfaces.includes('desktop')
          ? `<span class="badge badge-desktop">${escapeHtml(t('badgeDesktop'))}</span>`
          : '',
        surfaces.includes('cli')
          ? `<span class="badge badge-cli">${escapeHtml(t('badgeCli'))}</span>`
          : '',
      ].join('');

      const activeBadges = installedScopes
        .map(({ sc, meta }) => {
          const icon = presetsById[meta?.preset]?.icon || '🐾';
          const label = `${icon} ${sc}: ${meta?.preset || 'neko'}${meta?.callMe ? ` · ${meta.callMe}` : ''}`;
          return `<span class="badge badge-active">${escapeHtml(label)}</span>`;
        })
        .join('');

      const detectBadge = a.detected
        ? `<span class="badge badge-detected">● ${escapeHtml(t('detectedBadge'))}</span>`
        : '';

      const warnBadge = unsupported
        ? `<span class="badge badge-warn">${escapeHtml(t('notSupportedGlobal'))}</span>`
        : '';

      const quickApply = !unsupported
        ? `<button type="button" class="agent-quick-apply" data-apply-agent="${a.id}" title="${escapeHtml(t('quickApplyTitle'))}">${escapeHtml(t('quickApplyBtn'))}</button>`
        : '';

      const quickRemove =
        installedScopes.length > 0
          ? `<button type="button" class="agent-quick-remove" data-remove-agent="${a.id}" title="${escapeHtml(t('btnUninstall'))}">✕</button>`
          : '';

      const fullDisplayPath = getAgentDisplayPath(a, state.form.scope);

      return `
        <div class="agent-card${selected ? ' selected' : ''}${unsupported ? ' unsupported' : ''}" data-agent-id="${a.id}">
          <div class="agent-card-top">
            <div class="agent-left">
              <div class="agent-checkbox">${selected ? '✓' : ''}</div>
              <div>
                <div class="agent-name">${escapeHtml(a.name)}</div>
                <div class="agent-vendor">${escapeHtml(a.vendor)}</div>
              </div>
            </div>
            <div class="agent-card-actions">${quickApply}${quickRemove}</div>
          </div>
          <div class="agent-badges">${surfaceBadges}${detectBadge}${activeBadges}${warnBadge}</div>
          <div class="agent-path" title="${escapeHtml(fullDisplayPath)}">${escapeHtml(fullDisplayPath)}</div>
        </div>
      `;
    })
    .join('');

  for (const card of grid.querySelectorAll('.agent-card')) {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.agent-quick-remove') || e.target.closest('.agent-quick-apply')) return;
      const id = card.dataset.agentId;
      if (state.selectedAgents.has(id)) {
        state.selectedAgents.delete(id);
      } else {
        state.selectedAgents.add(id);
      }
      renderAgents();
      updateApplyButton();
    });
  }

  for (const applyBtn of grid.querySelectorAll('.agent-quick-apply')) {
    applyBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await runApply([applyBtn.dataset.applyAgent]);
    });
  }

  for (const rmBtn of grid.querySelectorAll('.agent-quick-remove')) {
    rmBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await runUninstall([rmBtn.dataset.removeAgent]);
    });
  }

  renderActiveSummary();
}

function quoteArg(value) {
  if (/^[a-zA-Z0-9._-]+$/.test(value)) return value;
  return `"${String(value).replaceAll('"', '\\"')}"`;
}

function buildCliCommand() {
  const parts = ['npx', 'github:CrimeyMike/Neko-Agent-Studio', 'on'];
  const allAgents = state.serverData?.agents || [];
  const selected = Array.from(state.selectedAgents);

  if (selected.length > 0 && selected.length === allAgents.length) {
    parts.push('-a', 'all');
  } else if (selected.length > 0) {
    const desktopIds = allAgents.filter((a) => (a.surfaces || []).includes('desktop')).map((a) => a.id);
    const cliIds = allAgents.filter((a) => (a.surfaces || []).includes('cli')).map((a) => a.id);
    const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
    if (sameSet(selected, desktopIds)) {
      parts.push('-a', 'desktop');
    } else if (sameSet(selected, cliIds)) {
      parts.push('-a', 'cli');
    } else {
      parts.push('-a', selected.join(','));
    }
  }

  parts.push('-p', state.form.preset, '-l', state.form.lang, '-i', state.form.level);
  if (state.form.callMe && state.form.callMe.trim()) {
    parts.push('-c', quoteArg(state.form.callMe.trim()));
  }
  if (state.form.nekoName && state.form.nekoName.trim()) {
    parts.push('--name', quoteArg(state.form.nekoName.trim()));
  }
  if (state.form.catchphrase && state.form.catchphrase.trim()) {
    parts.push('--catchphrase', quoteArg(state.form.catchphrase.trim()));
  }
  if (!state.form.allowActions) parts.push('--no-actions');
  if (!state.form.allowKaomoji) parts.push('--no-kaomoji');
  if (state.form.scope !== 'global') parts.push('-s', state.form.scope);
  if (state.form.dryRun) parts.push('--dry-run');
  parts.push('-y');
  return parts.join(' ');
}

function updateGeneratedCliCmd() {
  const el = document.getElementById('generatedCliCmd');
  if (el) {
    const cmd = buildCliCommand();
    el.textContent = cmd;
    el.title = cmd;
  }
}

function spawnCelebrationBurst() {
  const layer = document.getElementById('burstLayer');
  const btn = document.getElementById('applyBtn');
  if (!layer || !btn) return;
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const icons = ['🐾', '🌸', '✨', '🎀', '💖'];

  for (let i = 0; i < 14; i += 1) {
    const p = document.createElement('span');
    p.className = 'burst-particle';
    p.textContent = icons[i % icons.length];
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
    const dist = 65 + Math.random() * 85;
    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist - 30}px`);
    p.style.setProperty('--rot', `${(Math.random() - 0.5) * 180}deg`);
    layer.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

function updateApplyButton() {
  const btn = document.getElementById('applyBtn');
  const label = document.getElementById('applyBtnText');
  const count = state.selectedAgents.size;
  btn.disabled = count === 0;
  if (count === 0) {
    label.textContent = t('btnApplyEmpty');
  } else if (state.form.dryRun) {
    label.textContent = t('btnApplyDry')(count);
  } else {
    label.textContent = t('btnApply')(count);
  }
  updateGeneratedCliCmd();
}

function schedulePreview() {
  updateGeneratedCliCmd();
  if (previewTimer) clearTimeout(previewTimer);
  previewTimer = setTimeout(fetchPreview, 70);
}

async function fetchPreview() {
  try {
    const res = await fetch('/api/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.form),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    state.latestPrompt = data.prompt;
    const preset = state.serverData.presets.find((p) => p.id === data.config.preset);
    const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';
    const langLabel = state.serverData.languages[data.config.lang]?.shortLabel || data.config.lang;
    const levelLabel = t('levelShort')[data.config.level] || data.config.level;

    document.getElementById('previewAvatar').textContent = preset?.icon || '🐾';
    document.getElementById('previewTitle').textContent =
      (preset?.name[labelLang] || preset?.name.en) +
      (data.config.nekoName ? ` · ${data.config.nekoName}` : '');
    document.getElementById('previewMeta').textContent = `${langLabel} · ${levelLabel} · ${data.config.callMe}`;
    document.getElementById('bubbleNekoLabel').textContent =
      data.config.nekoName || t('bubbleNeko');
    document.getElementById('previewUserAsk').textContent = data.sample.userAsk;
    document.getElementById('previewNekoReply').innerHTML = formatDialogueHtml(data.sample.nekoReply);
    document.getElementById('promptCode').textContent = data.prompt;
  } catch (err) {
    showToast(err.message || 'Preview error', true);
  }
}

function renderReceipt({ mode, outcome }) {
  const card = document.getElementById('receiptCard');
  const title = document.getElementById('receiptTitle');
  const list = document.getElementById('receiptList');
  const tip = document.getElementById('receiptTip');
  const labels = t('actionLabels');

  const items =
    mode === 'uninstall'
      ? outcome.results.filter((r) => r.action === 'deleted' || r.action === 'cleaned')
      : outcome.results;

  if (mode === 'apply') {
    title.textContent = outcome.dryRun ? t('receiptDryTitle') : t('receiptApplyTitle');
    tip.textContent = outcome.dryRun ? '' : t('receiptApplyTip');
  } else {
    title.textContent = outcome.dryRun ? t('receiptDryTitle') : t('receiptUninstallTitle');
    tip.textContent = items.length > 0 ? t('receiptUninstallTip') : '';
  }

  const rows = [];
  for (const r of items) {
    const tag = labels[r.action] || r.action;
    rows.push(`
      <div class="receipt-item">
        <div>
          <strong>${escapeHtml(r.agentNames.join(' + '))}</strong>
          <div class="receipt-path">${escapeHtml(r.displayPath)}</div>
        </div>
        <span class="badge badge-detected">${escapeHtml(tag)}</span>
      </div>
    `);
  }

  for (const s of outcome.skipped || []) {
    const note = s.notes ? s.notes[state.uiLang] || s.notes.en : s.reason;
    rows.push(`
      <div class="receipt-item">
        <div>
          <strong>${escapeHtml(s.agentName)}</strong>
          <div class="receipt-path">${escapeHtml(note)}</div>
        </div>
        <span class="badge badge-warn">skipped</span>
      </div>
    `);
  }

  list.innerHTML =
    rows.length > 0
      ? rows.join('')
      : `<div class="receipt-item">${escapeHtml(t('receiptNoChange'))}</div>`;

  card.classList.remove('hidden');
}

async function runApply(specificAgentIds = null) {
  const targetIds = specificAgentIds || Array.from(state.selectedAgents);
  if (targetIds.length === 0) return;
  const btn = document.getElementById('applyBtn');
  btn.disabled = true;

  try {
    const res = await fetch('/api/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...state.form,
        agentIds: targetIds,
      }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    state.serverData.agents = data.agents;
    renderAgents();
    renderReceipt({ mode: 'apply', outcome: data.outcome });
    if (!data.outcome.dryRun) {
      spawnCelebrationBurst();
    }
    showToast(data.outcome.dryRun ? t('applyDryDone') : t('applyDone'));
  } catch (err) {
    showToast(err.message || 'Apply failed', true);
  } finally {
    updateApplyButton();
  }
}

async function runUninstall(specificAgentIds = null) {
  try {
    const agentIds =
      specificAgentIds ||
      (state.selectedAgents.size > 0 ? Array.from(state.selectedAgents) : undefined);

    const res = await fetch('/api/uninstall', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentIds,
        scope: specificAgentIds ? 'both' : state.form.scope === 'global' ? 'both' : state.form.scope,
        cwd: state.form.cwd,
        dryRun: state.form.dryRun,
      }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    state.serverData.agents = data.agents;
    renderAgents();
    renderReceipt({ mode: 'uninstall', outcome: data.outcome });
    showToast(data.outcome.dryRun ? t('applyDryDone') : t('uninstallDone'));
  } catch (err) {
    showToast(err.message || 'Uninstall failed', true);
  }
}

async function loadState(customCwd = null, preserveSelection = false) {
  const qs = customCwd ? `?cwd=${encodeURIComponent(customCwd)}` : '';
  const res = await fetch(`/api/state${qs}`);
  const data = await res.json();
  if (!data.ok) throw new Error(data.error);

  state.serverData = data;
  document.getElementById('versionBadge').textContent = `v${data.version}`;

  if (!preserveSelection) {
    state.uiLang = data.defaultUiLang === 'en' ? 'en' : 'zh';
    state.form.cwd = data.cwd;
    document.getElementById('cwdInput').value = data.cwd;

    if (data.activeConfig) {
      state.form.preset = data.activeConfig.preset || 'ragdoll';
      state.form.lang = data.activeConfig.lang || state.uiLang;
      state.form.level = data.activeConfig.level || 'medium';
      state.form.callMe = data.activeConfig.callMe || data.languages[state.form.lang].defaultCallMe;
      state.form.nekoName = data.activeConfig.nekoName || '';
      state.form.catchphrase = data.activeConfig.catchphrase || '';
      state.form.allowActions = data.activeConfig.allowActions !== false;
      state.form.allowKaomoji = data.activeConfig.allowKaomoji !== false;
      state.form.customNotes = data.activeConfig.customNotes || '';
    } else {
      state.form.lang = state.uiLang;
      state.form.callMe = data.languages[state.form.lang].defaultCallMe;
    }

    // Sync inputs
    document.getElementById('callMeInput').value = state.form.callMe;
    document.getElementById('nekoNameInput').value = state.form.nekoName;
    document.getElementById('catchphraseInput').value = state.form.catchphrase;
    document.getElementById('allowActionsToggle').checked = state.form.allowActions;
    document.getElementById('allowKaomojiToggle').checked = state.form.allowKaomoji;
    document.getElementById('customNotesInput').value = state.form.customNotes;
    updateNotesCounter();

    // Auto-select detected agents (fallback to Gemini CLI + Antigravity + Claude Code)
    const detected = data.agents.filter((a) => a.detected).map((a) => a.id);
    const initial = detected.length > 0 ? detected : ['gemini-cli', 'antigravity', 'claude-code'];
    state.selectedAgents = new Set(initial);
  }

  applyAccentColor();
  applyStaticTranslations();
  renderPresets();
  renderSegmentedControls();
  renderQuickChips();
  renderSurfaceFilters();
  renderAgents();
  updateApplyButton();
  await fetchPreview();
}

function bindEvents() {
  document.getElementById('langSwitchBtn').addEventListener('click', () => {
    state.uiLang = state.uiLang === 'zh' ? 'en' : 'zh';
    applyStaticTranslations();
    renderPresets();
    renderSegmentedControls();
    renderQuickChips();
    renderSurfaceFilters();
    renderAgents();
    updateApplyButton();
    schedulePreview();
  });

  document.getElementById('themeSwitchBtn').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeSwitchBtn').textContent = state.theme === 'light' ? '🌙' : '☀️';
  });

  document.getElementById('callMeInput').addEventListener('input', (e) => {
    state.form.callMe = e.target.value;
    schedulePreview();
  });

  document.getElementById('nekoNameInput').addEventListener('input', (e) => {
    state.form.nekoName = e.target.value;
    schedulePreview();
  });

  document.getElementById('catchphraseInput').addEventListener('input', (e) => {
    state.form.catchphrase = e.target.value;
    schedulePreview();
  });

  document.getElementById('allowActionsToggle').addEventListener('change', (e) => {
    state.form.allowActions = e.target.checked;
    schedulePreview();
  });

  document.getElementById('allowKaomojiToggle').addEventListener('change', (e) => {
    state.form.allowKaomoji = e.target.checked;
    schedulePreview();
  });

  document.getElementById('customNotesInput').addEventListener('input', (e) => {
    state.form.customNotes = e.target.value;
    updateNotesCounter();
    schedulePreview();
  });

  document.getElementById('dryRunToggle').addEventListener('change', (e) => {
    state.form.dryRun = e.target.checked;
    updateApplyButton();
  });

  document.getElementById('cwdInput').addEventListener('change', (e) => {
    state.form.cwd = e.target.value.trim();
  });

  document.getElementById('refreshCwdBtn').addEventListener('click', async () => {
    const nextCwd = document.getElementById('cwdInput').value.trim();
    state.form.cwd = nextCwd;
    try {
      await loadState(nextCwd, true);
      showToast(state.uiLang === 'zh' ? '已刷新 Agent 状态喵~' : 'Refreshed agent status, nya~');
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('selectDetectedBtn').addEventListener('click', () => {
    const detected = (state.serverData?.agents || []).filter((a) => a.detected).map((a) => a.id);
    state.selectedAgents = new Set(detected);
    renderAgents();
    updateApplyButton();
  });

  document.getElementById('selectDesktopBtn').addEventListener('click', () => {
    const desktop = (state.serverData?.agents || [])
      .filter((a) => (a.surfaces || []).includes('desktop'))
      .map((a) => a.id);
    state.selectedAgents = new Set(desktop);
    renderAgents();
    updateApplyButton();
  });

  document.getElementById('selectCliBtn').addEventListener('click', () => {
    const cli = (state.serverData?.agents || [])
      .filter((a) => (a.surfaces || []).includes('cli'))
      .map((a) => a.id);
    state.selectedAgents = new Set(cli);
    renderAgents();
    updateApplyButton();
  });

  document.getElementById('selectAllBtn').addEventListener('click', () => {
    state.selectedAgents = new Set((state.serverData?.agents || []).map((a) => a.id));
    renderAgents();
    updateApplyButton();
  });

  document.getElementById('clearSelectBtn').addEventListener('click', () => {
    state.selectedAgents.clear();
    renderAgents();
    updateApplyButton();
  });

  document.getElementById('applyBtn').addEventListener('click', () => runApply(null));
  document.getElementById('uninstallBtn').addEventListener('click', () => runUninstall(null));

  document.getElementById('copyCliBtn').addEventListener('click', async () => {
    const cmd = buildCliCommand();
    try {
      await navigator.clipboard.writeText(cmd);
      showToast(t('copiedCli'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = cmd;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t('copiedCli'));
    }
  });

  document.getElementById('copyPromptBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state.latestPrompt);
      showToast(t('copied'));
    } catch {
      const ta = document.createElement('textarea');
      ta.value = state.latestPrompt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t('copied'));
    }
  });

  document.getElementById('closeReceiptBtn').addEventListener('click', () => {
    document.getElementById('receiptCard').classList.add('hidden');
  });
}

bindEvents();
loadState().catch((err) => {
  showToast(err.message || 'Failed to load studio state', true);
});
