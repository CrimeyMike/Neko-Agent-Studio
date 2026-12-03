const I18N = {
  zh: {
    subtitle: '工业机能猫娘人格协议控制台 · 桌面端 & CLI 一键部署',
    btnCopyCli: 'COPY',
    copiedCli: '[OK] 已复制一键部署 CLI 命令喵~',
    step1Title: '选择猫娘干员人格',
    step2Title: '协议参数与语气校准',
    step2Hint: '右侧通信终端实时同步预览',
    step3Title: '部署目标节点（桌面端 & CLI）',
    promptLangLabel: '对话语言',
    levelLabel: '猫娘浓度',
    callMeLabel: '对你的专属称呼',
    advancedTitle: '进阶个性微调（昵称 · 口癖 · 动作开关 · 附加指令）',
    advancedDefault: 'DEFAULT',
    advancedCount: (n) => `${n} CUSTOM`,
    nekoNameLabel: '猫娘代号 / 昵称',
    nekoNamePlaceholder: '例如：雪球 / 小橘 / Mochi',
    catchphraseLabel: '专属口癖 / 语尾',
    catchphrasePlaceholder: '留空使用干员默认（如 喵~）',
    expressionLabel: '表达细节开关',
    allowActionsText: '动作描写 *(晃尾巴)*',
    allowKaomojiText: '颜文字 (=^･ω･^=)',
    customNotesLabel: '附加协议指令（可选）',
    customNotesPlaceholder: '例如：每次修完 Bug 后提醒我喝口水休息一下；代码解释尽量简洁清晰。',
    scopeLabel: '作用域',
    scopeGlobal: '全局',
    scopeProject: '项目',
    scopeBoth: '全部',
    btnDetected: '已检测',
    btnDesktop: '桌面端',
    btnCli: 'CLI',
    btnAll: '全选',
    btnClear: '清空',
    btnRefresh: '扫描节点',
    filterAll: 'ALL',
    filterDesktop: 'DESKTOP',
    filterCli: 'CLI',
    badgeDesktop: 'DESKTOP',
    badgeCli: 'CLI',
    quickApplyBtn: '⚡',
    quickApplyTitle: '立即一键部署到此节点',
    dryRunText: 'DRY RUN · 仅演练不写入磁盘',
    btnUninstall: '无损还原',
    btnApply: (n) => `一键部署到 ${n} 个节点`,
    btnApplyEmpty: '请先选择部署节点',
    btnApplyDry: (n) => `演练部署 (${n} 个节点)`,
    tabCommsLabel: '通信模拟',
    tabPayloadLabel: '规则源码',
    scenCoding: '排障开发',
    scenCasual: '日常问候',
    guardrailNote:
      'GUARDRAIL ACTIVE // 代码、命令、JSON、路径与报错原文始终保持 100% 严谨干净，绝不混入猫娘口癖。',
    promptCardTip: '写入本地 Agent，或复制用于网页版 Gemini / Claude / ChatGPT',
    btnCopy: '复制完整规则提示词',
    btnCopyShort: 'COPY',
    copied: '[OK] 已复制猫娘协议提示词喵~',
    activeSummary: (n, total) => `${String(n).padStart(2, '0')} ACTIVE`,
    detectedBadge: 'DETECTED',
    bubbleUser: 'USER // COMMANDER',
    bubbleNeko: 'OP // NEKO AGENT',
    applyDone: '[DEPLOY OK] 猫娘协议已成功部署喵~',
    applyDryDone: '[DRY RUN] 演练完成，未修改磁盘文件',
    uninstallDone: '[ROLLBACK OK] 已无损还原原配置喵~',
    receiptApplyTitle: 'DEPLOY COMPLETE',
    receiptDryTitle: 'DRY RUN SIMULATION',
    receiptUninstallTitle: 'ROLLBACK COMPLETE',
    receiptApplyTip: 'NEXT // 打开对应 AI Agent 开启新对话，猫娘人格即自动生效喵~',
    receiptUninstallTip: 'CLEAN // 已安全剥离猫娘区块并保留你的原有规则。',
    receiptNoChange: '没有发现需要修改或还原的目标文件。',
    footerTag: '零依赖本地运行 · 安全无损可还原',
    themeLabelDark: 'PAPER',
    themeLabelLight: 'CARBON',
    actionLabels: {
      created: 'CREATED',
      updated: 'UPDATED',
      unchanged: 'SYNCED',
      deleted: 'REMOVED',
      cleaned: 'CLEANED',
    },
    levelShort: { light: '微甜', medium: '标准', full: '全糖' },
    notesPresets: [
      '每次修完 Bug 后温馨提醒我喝口水休息一下',
      '回答尽量简短直接，少说废话',
      '遇到报错先给根因再给修复代码',
    ],
  },
  en: {
    subtitle: 'Tactical Industrial Catgirl Protocol Studio · Desktop & CLI One-Click Deploy',
    btnCopyCli: 'COPY',
    copiedCli: '[OK] One-line deploy command copied, nya~',
    step1Title: 'Select Catgirl Operator Archetype',
    step2Title: 'Protocol Voice & Parameter Tuning',
    step2Hint: 'Synced live to telemetry console',
    step3Title: 'Deployment Targets (Desktop & CLI)',
    promptLangLabel: 'LANGUAGE',
    levelLabel: 'INTENSITY',
    callMeLabel: 'ADDRESS USER AS',
    advancedTitle: 'Advanced Fine-Tune (Codename · Catchphrase · Toggles · Notes)',
    advancedDefault: 'DEFAULT',
    advancedCount: (n) => `${n} CUSTOM`,
    nekoNameLabel: 'OPERATOR CODENAME',
    nekoNamePlaceholder: 'e.g. Mochi / Luna / Yuki',
    catchphraseLabel: 'SIGNATURE CATCHPHRASE',
    catchphrasePlaceholder: 'Default per preset (e.g. nya~)',
    expressionLabel: 'EXPRESSION FLAGS',
    allowActionsText: 'Action cues *(swishes tail)*',
    allowKaomojiText: 'Kaomoji (=^･ω･^=)',
    customNotesLabel: 'EXTRA PROTOCOL NOTES',
    customNotesPlaceholder: 'e.g. Remind me to hydrate after fixing bugs; keep answers concise.',
    scopeLabel: 'SCOPE',
    scopeGlobal: 'Global',
    scopeProject: 'Project',
    scopeBoth: 'Both',
    btnDetected: 'Detected',
    btnDesktop: 'Desktop',
    btnCli: 'CLI',
    btnAll: 'All',
    btnClear: 'Clear',
    btnRefresh: 'RESCAN',
    filterAll: 'ALL',
    filterDesktop: 'DESKTOP',
    filterCli: 'CLI',
    badgeDesktop: 'DESKTOP',
    badgeCli: 'CLI',
    quickApplyBtn: '⚡',
    quickApplyTitle: 'Deploy immediately to this node',
    dryRunText: 'DRY RUN · Simulate without disk writes',
    btnUninstall: 'ROLLBACK',
    btnApply: (n) => `DEPLOY TO ${n} NODE${n === 1 ? '' : 'S'}`,
    btnApplyEmpty: 'SELECT TARGET NODES',
    btnApplyDry: (n) => `SIMULATE (${n} NODE${n === 1 ? '' : 'S'})`,
    tabCommsLabel: 'COMMS LINK',
    tabPayloadLabel: 'RULE PAYLOAD',
    scenCoding: 'DEBUG',
    scenCasual: 'GREETING',
    guardrailNote:
      'GUARDRAIL ACTIVE // Source code, commands, JSON, paths, and error logs remain 100% clean & unpolluted.',
    promptCardTip: 'Writes to local agents, or copy for web Gemini / Claude / ChatGPT',
    btnCopy: 'COPY FULL PROMPT',
    btnCopyShort: 'COPY',
    copied: '[OK] Persona prompt copied to clipboard, nya~',
    activeSummary: (n) => `${String(n).padStart(2, '0')} ACTIVE`,
    detectedBadge: 'DETECTED',
    bubbleUser: 'USER // COMMANDER',
    bubbleNeko: 'OP // NEKO AGENT',
    applyDone: '[DEPLOY OK] Neko protocol applied, nya!',
    applyDryDone: '[DRY RUN] Simulation complete (no disk writes)',
    uninstallDone: '[ROLLBACK OK] Original configs restored, nya~',
    receiptApplyTitle: 'DEPLOY COMPLETE',
    receiptDryTitle: 'DRY RUN SIMULATION',
    receiptUninstallTitle: 'ROLLBACK COMPLETE',
    receiptApplyTip: 'NEXT // Start a new chat in your AI agent to connect with your catgirl!',
    receiptUninstallTip: 'CLEAN // Managed blocks stripped while preserving your own rules.',
    receiptNoChange: 'No target files required modification.',
    footerTag: 'Zero-dependency local studio · 100% lossless & reversible',
    themeLabelDark: 'PAPER',
    themeLabelLight: 'CARBON',
    actionLabels: {
      created: 'CREATED',
      updated: 'UPDATED',
      unchanged: 'SYNCED',
      deleted: 'REMOVED',
      cleaned: 'CLEANED',
    },
    levelShort: { light: 'Light', medium: 'Medium', full: 'Full' },
    notesPresets: [
      'Remind me to drink water after fixing bugs',
      'Keep explanations concise and bullet-pointed',
      'Always summarize root cause before showing the fix',
    ],
  },
};

const PRESET_CODES = {
  ragdoll: 'OP-01',
  calico: 'OP-02',
  kuudere: 'OP-03',
  tabby: 'OP-04',
  pro: 'OP-05',
};

const QUICK_CHIPS = {
  callMe: {
    zh: ['主人', '博士', '管理员', '前辈', '老师'],
    en: ['Master', 'Doctor', 'Endmin', 'Senpai', 'Captain'],
    ja: ['ご主人様', 'ドクター', '管理人', '先輩'],
  },
  nekoName: {
    zh: ['雪球', '小橘', '露娜', '凯尔希喵', '佩丽卡喵'],
    en: ['Mochi', 'Luna', 'Yuki', 'Kuro', 'Perlica'],
    ja: ['もち', 'ルナ', 'ゆき', 'クロ'],
  },
  catchphrase: {
    zh: ['喵~', '呜喵', '咪呜~', '喵呜'],
    en: ['nya~', 'mew~', 'purr~', 'mrow~'],
    ja: ['にゃ〜', 'みゃ〜', 'にゃん'],
  },
};

const state = {
  uiLang: 'zh',
  theme: 'dark',
  surfaceFilter: 'all',
  inspectorTab: 'comms',
  commsScenario: 'coding',
  advancedOpen: false,
  serverData: null,
  selectedAgents: new Set(),
  latestSample: null,
  latestPrompt: '',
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
    el.style.transform = 'translateX(10px)';
    el.style.transition = 'all 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2600);
}

function getPresetAccent(preset) {
  if (!preset) return '#ff5c97';
  return state.theme === 'dark' ? preset.accentDark || preset.accent : preset.accent;
}

function applyAccentColor() {
  const preset = state.serverData?.presets?.find((p) => p.id === state.form.preset);
  const accent = getPresetAccent(preset);
  document.documentElement.style.setProperty('--op-accent', accent);
  document.documentElement.style.setProperty(
    '--op-soft',
    `color-mix(in srgb, ${accent} 14%, transparent)`,
  );
  document.documentElement.style.setProperty(
    '--op-border',
    `color-mix(in srgb, ${accent} 48%, transparent)`,
  );
}

function applyStaticTranslations() {
  document.documentElement.lang = state.uiLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langSwitchBtn').textContent = state.uiLang === 'zh' ? 'EN' : '中';
  document.getElementById('themeSwitchBtn').textContent =
    state.theme === 'dark' ? t('themeLabelDark') : t('themeLabelLight');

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
  updateAdvancedBadge();
}

function updateAdvancedBadge() {
  let count = 0;
  if (state.form.nekoName.trim()) count += 1;
  if (state.form.catchphrase.trim()) count += 1;
  if (!state.form.allowActions) count += 1;
  if (!state.form.allowKaomoji) count += 1;
  if (state.form.customNotes.trim()) count += 1;

  const badge = document.getElementById('advancedBadge');
  badge.classList.toggle('has-custom', count > 0);
  badge.textContent = count > 0 ? t('advancedCount')(count) : t('advancedDefault');
}

function renderPresets() {
  const grid = document.getElementById('presetGrid');
  const presets = state.serverData?.presets || [];
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';

  grid.innerHTML = presets
    .map((p) => {
      const selected = p.id === state.form.preset;
      const accent = getPresetAccent(p);
      const code = PRESET_CODES[p.id] || 'OP-00';
      return `
        <button
          type="button"
          class="preset-card${selected ? ' selected' : ''}"
          role="radio"
          aria-checked="${selected}"
          data-preset="${p.id}"
          style="--card-accent: ${accent}"
        >
          <div class="preset-top">
            <span class="preset-code">${code}</span>
            <span class="preset-icon">${p.icon}</span>
          </div>
          <div class="preset-name">${escapeHtml(p.name[labelLang] || p.name.en)}</div>
          <span class="preset-badge">${escapeHtml(p.badge[labelLang] || p.badge.en)}</span>
          <div class="preset-tagline">${escapeHtml(p.tagline[labelLang] || p.tagline.en)}</div>
          <span class="preset-corner-mark" aria-hidden="true"></span>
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
  const langEl = document.getElementById('langSegmented');
  const langs = Object.values(state.serverData?.languages || {});
  langEl.innerHTML = langs
    .map(
      (l) => `
      <button type="button" class="seg-btn${state.form.lang === l.id ? ' active' : ''}" role="radio" aria-checked="${state.form.lang === l.id}" data-lang="${l.id}">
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

  const levelEl = document.getElementById('levelSegmented');
  const levels = ['light', 'medium', 'full'];
  const shortMap = t('levelShort');
  levelEl.innerHTML = levels
    .map(
      (lv) => `
      <button type="button" class="seg-btn${state.form.level === lv ? ' active' : ''}" role="radio" aria-checked="${state.form.level === lv}" data-level="${lv}">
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

  const scopeEl = document.getElementById('scopeSegmented');
  const scopes = [
    { id: 'global', label: t('scopeGlobal') },
    { id: 'project', label: t('scopeProject') },
    { id: 'both', label: t('scopeBoth') },
  ];
  scopeEl.innerHTML = scopes
    .map(
      (sc) => `
      <button type="button" class="seg-btn${state.form.scope === sc.id ? ' active' : ''}" role="radio" aria-checked="${state.form.scope === sc.id}" data-scope="${sc.id}">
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
    updateAdvancedBadge();
    schedulePreview();
  });

  fillChips(
    'catchphraseChips',
    QUICK_CHIPS.catchphrase[promptLang] || QUICK_CHIPS.catchphrase.zh,
    (v) => {
      state.form.catchphrase = v;
      document.getElementById('catchphraseInput').value = v;
      updateAdvancedBadge();
      schedulePreview();
    },
  );

  fillChips('notesChips', t('notesPresets'), (v) => {
    const current = state.form.customNotes.trim();
    const next = current ? `${current}\n- ${v}` : `- ${v}`;
    state.form.customNotes = next.slice(0, 400);
    document.getElementById('customNotesInput').value = state.form.customNotes;
    updateNotesCounter();
    updateAdvancedBadge();
    schedulePreview();
  });
}

function updateNotesCounter() {
  document.getElementById('notesCounter').textContent = `${state.form.customNotes.length} / 400`;
}

function getAgentDisplayPath(agent, scope) {
  if (scope === 'global') return agent.scopes.global.displayPath;
  if (scope === 'project') return agent.scopes.project.displayPath;
  return `${agent.scopes.global.displayPath} + ${agent.scopes.project.displayPath}`;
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
      <button type="button" class="filter-pill${state.surfaceFilter === tab.id ? ' active' : ''}" role="tab" aria-selected="${state.surfaceFilter === tab.id}" data-surface="${tab.id}">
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

  grid.innerHTML = agents
    .map((a) => {
      const selected = state.selectedAgents.has(a.id);
      const surfaces = a.surfaces || [];

      const installedScopes = [];
      if (a.scopes.global?.installed) installedScopes.push({ sc: 'G', meta: a.scopes.global.metadata });
      if (a.scopes.project?.installed) installedScopes.push({ sc: 'P', meta: a.scopes.project.metadata });

      const surfaceBadges = [
        surfaces.includes('desktop')
          ? `<span class="badge badge-desktop">${escapeHtml(t('badgeDesktop'))}</span>`
          : '',
        surfaces.includes('cli')
          ? `<span class="badge badge-cli">${escapeHtml(t('badgeCli'))}</span>`
          : '',
      ].join('');

      const detectBadge = a.detected
        ? `<span class="badge badge-detected">● ${escapeHtml(t('detectedBadge'))}</span>`
        : '';

      const activeBadges = installedScopes
        .map(({ sc, meta }) => {
          const code = PRESET_CODES[meta?.preset] || 'OP';
          const label = `${sc}:${code}${meta?.callMe ? `·${meta.callMe}` : ''}`;
          return `<span class="badge badge-active">${escapeHtml(label)}</span>`;
        })
        .join('');

      const quickApply = `<button type="button" class="node-act-btn deploy-one" data-apply-agent="${a.id}" title="${escapeHtml(t('quickApplyTitle'))}">${escapeHtml(t('quickApplyBtn'))}</button>`;
      const quickRemove =
        installedScopes.length > 0
          ? `<button type="button" class="node-act-btn remove-one" data-remove-agent="${a.id}" title="${escapeHtml(t('btnUninstall'))}">✕</button>`
          : '';

      const fullDisplayPath = getAgentDisplayPath(a, state.form.scope);

      return `
        <div class="agent-card${selected ? ' selected' : ''}" role="checkbox" aria-checked="${selected}" tabindex="0" data-agent-id="${a.id}">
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
          <div class="agent-badges">${surfaceBadges}${detectBadge}${activeBadges}</div>
          <div class="agent-path" title="${escapeHtml(fullDisplayPath)}">${escapeHtml(fullDisplayPath)}</div>
        </div>
      `;
    })
    .join('');

  for (const card of grid.querySelectorAll('.agent-card')) {
    const toggleCard = () => {
      const id = card.dataset.agentId;
      if (state.selectedAgents.has(id)) state.selectedAgents.delete(id);
      else state.selectedAgents.add(id);
      renderAgents();
      updateApplyButton();
    };
    card.addEventListener('click', (e) => {
      if (e.target.closest('.node-act-btn')) return;
      toggleCard();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggleCard();
      }
    });
  }

  for (const applyBtn of grid.querySelectorAll('.deploy-one')) {
    applyBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await runApply([applyBtn.dataset.applyAgent]);
    });
  }

  for (const rmBtn of grid.querySelectorAll('.remove-one')) {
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

function updateApplyButton() {
  const btn = document.getElementById('applyBtn');
  const label = document.getElementById('applyBtnText');
  const dock = document.getElementById('tacticalDock');
  const count = state.selectedAgents.size;

  btn.disabled = count === 0;
  dock.classList.toggle('is-dryrun', state.form.dryRun);

  if (count === 0) {
    label.textContent = t('btnApplyEmpty');
  } else if (state.form.dryRun) {
    label.textContent = t('btnApplyDry')(count);
  } else {
    label.textContent = t('btnApply')(count);
  }
  updateGeneratedCliCmd();
}

function renderDialogueScenario() {
  if (!state.latestSample) return;
  const active =
    state.commsScenario === 'casual' && state.latestSample.casual
      ? state.latestSample.casual
      : state.latestSample;
  document.getElementById('previewUserAsk').textContent = active.userAsk;
  document.getElementById('previewNekoReply').innerHTML = formatDialogueHtml(active.nekoReply);
  document.getElementById('scenCodingBtn').classList.toggle('active', state.commsScenario === 'coding');
  document.getElementById('scenCasualBtn').classList.toggle('active', state.commsScenario === 'casual');
}

function switchInspectorTab(tab) {
  state.inspectorTab = tab;
  const isComms = tab === 'comms';
  document.getElementById('tabComms').classList.toggle('active', isComms);
  document.getElementById('tabComms').setAttribute('aria-selected', String(isComms));
  document.getElementById('tabPayload').classList.toggle('active', !isComms);
  document.getElementById('tabPayload').setAttribute('aria-selected', String(!isComms));
  document.getElementById('paneComms').classList.toggle('hidden', !isComms);
  document.getElementById('panePayload').classList.toggle('hidden', isComms);
}

function schedulePreview() {
  updateGeneratedCliCmd();
  if (previewTimer) clearTimeout(previewTimer);
  previewTimer = setTimeout(fetchPreview, 65);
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
    state.latestSample = data.sample;

    const preset = state.serverData.presets.find((p) => p.id === data.config.preset);
    const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';
    const langLabel = state.serverData.languages[data.config.lang]?.shortLabel || data.config.lang;
    const levelLabel = t('levelShort')[data.config.level] || data.config.level;
    const code = PRESET_CODES[data.config.preset] || 'OP-01';

    document.getElementById('previewAvatar').textContent = preset?.icon || '🐾';
    document.getElementById('previewCode').textContent = `${code} // ${data.config.preset.toUpperCase()}`;
    document.getElementById('previewTitle').textContent =
      (preset?.name[labelLang] || preset?.name.en) +
      (data.config.nekoName ? ` · ${data.config.nekoName}` : '');
    document.getElementById('previewMeta').textContent = `${langLabel} · ${levelLabel} · ${data.config.callMe}`;
    document.getElementById('bubbleNekoLabel').textContent = data.config.nekoName
      ? `${code} // ${data.config.nekoName}`
      : t('bubbleNeko');
    document.getElementById('promptCode').textContent = data.prompt;

    const approxTokens = Math.max(1, Math.round(data.prompt.length / 2.2));
    document.getElementById('payloadStats').textContent = `${data.prompt.length} CHARS · ~${approxTokens} TOKENS`;

    renderDialogueScenario();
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
      <div class="receipt-item is-skipped">
        <div>
          <strong>${escapeHtml(s.agentName)}</strong>
          <div class="receipt-path">${escapeHtml(note)}</div>
        </div>
        <span class="badge badge-desktop">SKIPPED</span>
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

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(successMsg);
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
    const savedTheme = (() => {
      try {
        return localStorage.getItem('neko_studio_theme');
      } catch {
        return null;
      }
    })();
    if (savedTheme === 'light' || savedTheme === 'dark') {
      state.theme = savedTheme;
      document.documentElement.setAttribute('data-theme', state.theme);
    }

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

    document.getElementById('callMeInput').value = state.form.callMe;
    document.getElementById('nekoNameInput').value = state.form.nekoName;
    document.getElementById('catchphraseInput').value = state.form.catchphrase;
    document.getElementById('allowActionsToggle').checked = state.form.allowActions;
    document.getElementById('allowKaomojiToggle').checked = state.form.allowKaomoji;
    document.getElementById('customNotesInput').value = state.form.customNotes;
    updateNotesCounter();

    const detected = data.agents.filter((a) => a.detected).map((a) => a.id);
    const initial = detected.length > 0 ? detected : ['antigravity', 'gemini-cli', 'claude-code'];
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
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem('neko_studio_theme', state.theme);
    } catch {
      // ignore storage errors
    }
    applyAccentColor();
    applyStaticTranslations();
    renderPresets();
  });

  document.getElementById('advancedDrawerBtn').addEventListener('click', () => {
    state.advancedOpen = !state.advancedOpen;
    document.getElementById('advancedDrawer').classList.toggle('open', state.advancedOpen);
    document.getElementById('advancedBody').classList.toggle('hidden', !state.advancedOpen);
    document.getElementById('advancedDrawerBtn').setAttribute('aria-expanded', String(state.advancedOpen));
  });

  document.getElementById('tabComms').addEventListener('click', () => switchInspectorTab('comms'));
  document.getElementById('tabPayload').addEventListener('click', () => switchInspectorTab('payload'));
  document.getElementById('scenCodingBtn').addEventListener('click', () => {
    state.commsScenario = 'coding';
    renderDialogueScenario();
  });
  document.getElementById('scenCasualBtn').addEventListener('click', () => {
    state.commsScenario = 'casual';
    renderDialogueScenario();
  });

  document.getElementById('callMeInput').addEventListener('input', (e) => {
    state.form.callMe = e.target.value;
    schedulePreview();
  });

  document.getElementById('nekoNameInput').addEventListener('input', (e) => {
    state.form.nekoName = e.target.value;
    updateAdvancedBadge();
    schedulePreview();
  });

  document.getElementById('catchphraseInput').addEventListener('input', (e) => {
    state.form.catchphrase = e.target.value;
    updateAdvancedBadge();
    schedulePreview();
  });

  document.getElementById('allowActionsToggle').addEventListener('change', (e) => {
    state.form.allowActions = e.target.checked;
    updateAdvancedBadge();
    schedulePreview();
  });

  document.getElementById('allowKaomojiToggle').addEventListener('change', (e) => {
    state.form.allowKaomoji = e.target.checked;
    updateAdvancedBadge();
    schedulePreview();
  });

  document.getElementById('customNotesInput').addEventListener('input', (e) => {
    state.form.customNotes = e.target.value;
    updateNotesCounter();
    updateAdvancedBadge();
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
      showToast(state.uiLang === 'zh' ? '[SCAN OK] 已刷新节点状态喵~' : '[SCAN OK] Nodes refreshed, nya~');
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

  document.getElementById('copyCliBtn').addEventListener('click', () => {
    copyText(buildCliCommand(), t('copiedCli'));
  });

  document.getElementById('copyPromptBtn').addEventListener('click', () => {
    copyText(state.latestPrompt, t('copied'));
  });

  document.getElementById('copyPromptBtnAlt').addEventListener('click', () => {
    copyText(state.latestPrompt, t('copied'));
  });

  document.getElementById('closeReceiptBtn').addEventListener('click', () => {
    document.getElementById('receiptCard').classList.add('hidden');
  });
}

bindEvents();
loadState().catch((err) => {
  showToast(err.message || 'Failed to load studio state', true);
});
