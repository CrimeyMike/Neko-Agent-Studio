const I18N = {
  zh: {
    navStep1: '择定人格',
    navStep2: '校准语气',
    navStep3: '一键部署',
    navWallpaper: '背景定制',
    wpTitle: '自定义客户端背景',
    wpBtnUpload: '+ 上传角色图片',
    wpDropTitle: '拖拽或点击上传自定义图片（如希露菲等二次元角色）',
    wpDropSub: '支持 PNG / JPG / WEBP / GIF · 最大 15 MB · 仅保存在本机',
    wpGalleryLabel: '已上传壁纸库',
    wpGalleryEmpty: '还没有上传图片，点击上方区域选择你喜欢的角色壁纸喵~',
    wpFitLabel: '构图与角色定位',
    wpFitCover: '全屏铺满',
    wpFitRight: '右下立绘',
    wpFitContain: '居中适应',
    wpOpacityLabel: '背景可见度',
    wpBlurLabel: '背景柔焦模糊',
    wpTargetsLabel: '应用到以下客户端',
    wpCopyExt: '复制 IDE 扩展 ID',
    wpCopiedExt: '已复制 shalldie.background，在 IDE 扩展商店搜索安装即可喵~',
    wpMoreTargets: (n) => `展开其余 ${n} 款支持的 IDE / 终端`,
    wpBtnBack: '返回猫娘人格设置',
    wpBtnRevert: '还原默认背景',
    wpApplyNoImg: '请先上传并选择图片',
    wpApplyNoTarget: '请至少选择 1 个客户端',
    wpApplyReady: (n) => `一键应用到 ${n} 个客户端`,
    wpApplyDry: (n) => `演练预览（${n} 个客户端）`,
    wpUploaded: '图片上传成功喵！',
    wpDeleted: '已移除该壁纸喵~',
    wpApplied: '自定义背景已一键应用喵！✨',
    wpReverted: '已无损还原默认背景喵~',
    wpReceiptAppliedTitle: '背景应用完成',
    wpReceiptDryTitle: '演练计划（未写入文件）',
    wpReceiptRevertedTitle: '已还原默认背景',
    wpReceiptIdeTip:
      '💡 提示：Neko Studio / Windows Terminal 立即生效；Antigravity / VS Code / Cursor 等 IDE 首次使用需在扩展商店安装 Background (shalldie.background) 扩展并重载一次，之后换图均可直接一键同步喵~',
    wpReceiptNativeTip: '🐾 背景已生效！切换回对应终端或面板即可看到你的自定义角色壁纸喵~',
    wpActiveBadge: '已生效',
    railHint: '点击切换预览',
    stage1Guide: '选好喜欢的猫娘性格，下一步自定义称呼与萌度',
    btnNextStep2: '下一步：校准语气',
    step2Title: '校准语气与专属设定',
    promptLangLabel: '对话语言',
    levelLabel: '猫娘浓度',
    callMeLabel: '希望猫娘怎么称呼你',
    advancedTitle: '进阶设定（猫娘昵称 · 口癖 · 动作开关 · 补充指令）',
    advancedDefault: '默认',
    advancedCount: (n) => `已定制 ${n} 项`,
    nekoNameLabel: '猫娘昵称（可选）',
    nekoNamePlaceholder: '例如：雪球 / 小橘 / Mochi',
    catchphraseLabel: '专属口癖（可选）',
    catchphrasePlaceholder: '留空使用默认（如 喵~）',
    allowActionsText: '动作描写 *(晃尾巴)*',
    allowKaomojiText: '颜文字 (=^･ω･^=)',
    customNotesLabel: '补充设定（可选）',
    customNotesPlaceholder: '例如：每次修完 Bug 后提醒我喝口水；解释代码尽量简洁。',
    tabCommsLabel: '对话预览',
    tabPayloadLabel: '规则源码',
    scenCoding: '排障开发',
    scenCasual: '日常问候',
    guardrailNote:
      'GUARDRAIL // 代码、命令、JSON 与报错原文始终保持 100% 专业干净，绝不混入猫娘口癖。',
    btnCopy: '复制完整提示词',
    copied: '已复制完整猫娘提示词喵~',
    btnBackStep1: '返回选人格',
    btnNextStep3: '下一步：选择部署目标',
    btnCopyCli: '复制等效 CLI 命令',
    copiedCli: '已复制一键 CLI 命令喵~',
    btnEditConfig: '调整设定',
    scopeLabel: '生效范围',
    scopeGlobal: '全局生效（推荐）',
    scopeProject: '仅当前项目',
    scopeBoth: '全局 + 项目',
    cwdLabel: '项目路径',
    btnRefresh: '扫描',
    detectedHeading: (n) => `本机已检测到 ${n} 款 Agent`,
    detectedEmptyHeading: '全部支持的 AI Agent（桌面端 & CLI）',
    detectedSub: '已为你自动勾选，点击卡片可自由开关',
    btnDetected: '仅选已检测',
    btnClear: '清空',
    moreAgentsTitle: (n) => `展开其余 ${n} 款支持的 AI Agent（桌面端 & CLI）`,
    btnDesktop: '全选桌面端',
    btnCli: '全选 CLI',
    btnAll: '全部 14 款',
    filterAll: '全部',
    filterDesktop: '桌面端',
    filterCli: 'CLI',
    btnBackStep2: '返回校准',
    dryRunText: '仅演练预览 (Dry Run)',
    btnUninstall: '无损还原',
    btnApply: (n) => `一键部署到 ${n} 款 Agent`,
    btnApplyEmpty: '请至少选择 1 款 Agent',
    btnApplyDry: (n) => `演练部署（${n} 款 Agent）`,
    activeSummary: (n) => `${String(n).padStart(2, '0')} ACTIVE`,
    nodeActive: (code) => `已启用 · ${code}`,
    nodeRemove: '还原',
    bubbleUser: 'USER // TX',
    bubbleNeko: 'OP // RX',
    applyDone: '猫娘协议已一键部署完成喵！',
    applyDryDone: '演练完成（未修改磁盘文件）',
    uninstallDone: '已无损还原原配置喵~',
    receiptApplyTitle: '部署完成',
    receiptDryTitle: '演练计划（未写入磁盘）',
    receiptUninstallTitle: '已无损还原',
    receiptApplyTip: '🐾 下一步：打开对应的 AI Agent 开启新对话，即可体验设定的猫娘语气喵~',
    receiptUninstallTip: '已安全剥离猫娘区块，原有规则保持完整无损。',
    receiptNoChange: '没有发现需要修改或还原的文件。',
    footerTag: '零依赖本地运行 · 100% 安全无损可还原',
    themeLabelDark: 'PAPER',
    themeLabelLight: 'CARBON',
    step3Sub: (n) => `已选 ${n} 款`,
    actionLabels: {
      created: 'CREATED',
      updated: 'UPDATED',
      unchanged: 'SYNCED',
      deleted: 'REMOVED',
      cleaned: 'CLEANED',
    },
    levelMeta: {
      light: { title: '微甜', desc: '专业优先 · 偶尔点缀' },
      medium: { title: '标准', desc: '自然治愈 · 黄金平衡' },
      full: { title: '全糖', desc: '萌度拉满 · 灵动互动' },
    },
    traitPills: {
      ragdoll: ['语气温软治愈', '耐心循循善诱', '零代码污染'],
      calico: ['嘴硬心软反差萌', '极致代码洁癖', '零代码污染'],
      kuudere: ['淡定优雅克制', '一针见血排障', '零代码污染'],
      tabby: ['元气热情小太阳', '主动覆盖边界', '零代码污染'],
      pro: ['资深工程师效率', '极简轻点缀', '零代码污染'],
    },
    notesPresets: [
      '每次修完 Bug 后温馨提醒我喝口水休息一下',
      '回答尽量简短直接，少说废话',
      '遇到报错先给根因再给修复代码',
    ],
  },
  en: {
    navStep1: 'Archetype',
    navStep2: 'Calibrate',
    navStep3: 'Deploy',
    navWallpaper: 'Wallpaper',
    wpTitle: 'Custom Client Background',
    wpBtnUpload: '+ Upload Image',
    wpDropTitle: 'Drop or click to upload your custom wallpaper (anime characters, art, etc.)',
    wpDropSub: 'PNG / JPG / WEBP / GIF · Up to 15 MB · Stored locally only',
    wpGalleryLabel: 'Uploaded Wallpapers',
    wpGalleryEmpty: 'No images uploaded yet — click above to add your favorite character wallpaper, nya~',
    wpFitLabel: 'Layout & Framing',
    wpFitCover: 'Cover Full',
    wpFitRight: 'Corner Character',
    wpFitContain: 'Center Fit',
    wpOpacityLabel: 'Visibility (Opacity)',
    wpBlurLabel: 'Soft Blur',
    wpTargetsLabel: 'Apply to Clients',
    wpCopyExt: 'Copy IDE Extension ID',
    wpCopiedExt: 'Copied "shalldie.background" — install it from your IDE Extensions Marketplace, nya~',
    wpMoreTargets: (n) => `Show ${n} more supported IDEs & terminals`,
    wpBtnBack: 'Back to Persona Setup',
    wpBtnRevert: 'Revert Default',
    wpApplyNoImg: 'Upload & select an image first',
    wpApplyNoTarget: 'Select at least 1 client',
    wpApplyReady: (n) => `Apply to ${n} Client${n === 1 ? '' : 's'}`,
    wpApplyDry: (n) => `Dry Run (${n} Client${n === 1 ? '' : 's'})`,
    wpUploaded: 'Wallpaper uploaded, nya!',
    wpDeleted: 'Wallpaper deleted, nya~',
    wpApplied: 'Custom background applied, nya! ✨',
    wpReverted: 'Reverted to default background, nya~',
    wpReceiptAppliedTitle: 'Background Applied',
    wpReceiptDryTitle: 'Dry-Run Plan (No Files Written)',
    wpReceiptRevertedTitle: 'Background Reverted',
    wpReceiptIdeTip:
      '💡 Tip: Neko Studio & Windows Terminal update instantly; for Antigravity / VS Code / Cursor, install the "Background" (shalldie.background) extension once and reload — future changes sync in one click!',
    wpReceiptNativeTip: '🐾 Applied! Switch to your terminal or studio to see your custom background, nya~',
    wpActiveBadge: 'Active',
    railHint: 'Click to preview',
    stage1Guide: 'Pick your favorite catgirl archetype, then tune voice & nickname next',
    btnNextStep2: 'Next: Calibrate Voice',
    step2Title: 'Calibrate Voice & Personalization',
    promptLangLabel: 'LANGUAGE',
    levelLabel: 'NEKO INTENSITY',
    callMeLabel: 'HOW SHE ADDRESSES YOU',
    advancedTitle: 'Advanced (Nickname · Catchphrase · Toggles · Extra Notes)',
    advancedDefault: 'Default',
    advancedCount: (n) => `${n} Custom`,
    nekoNameLabel: 'Catgirl Nickname (Optional)',
    nekoNamePlaceholder: 'e.g. Mochi / Luna / Yuki',
    catchphraseLabel: 'Catchphrase (Optional)',
    catchphrasePlaceholder: 'Preset default (e.g. nya~)',
    allowActionsText: 'Action cues *(swishes tail)*',
    allowKaomojiText: 'Kaomoji (=^･ω･^=)',
    customNotesLabel: 'Extra Notes (Optional)',
    customNotesPlaceholder: 'e.g. Remind me to hydrate after fixing bugs; keep answers concise.',
    tabCommsLabel: 'Live Chat',
    tabPayloadLabel: 'Rule Source',
    scenCoding: 'Debug',
    scenCasual: 'Greeting',
    guardrailNote:
      'GUARDRAIL // Source code, commands, JSON, and error logs stay 100% clean & unpolluted.',
    btnCopy: 'Copy Full Prompt',
    copied: 'Persona prompt copied, nya~',
    btnBackStep1: 'Back to Archetype',
    btnNextStep3: 'Next: Choose Deploy Targets',
    btnCopyCli: 'Copy CLI Command',
    copiedCli: 'One-line CLI command copied, nya~',
    btnEditConfig: 'Edit Persona',
    scopeLabel: 'INSTALL SCOPE',
    scopeGlobal: 'Global (Recommended)',
    scopeProject: 'Current Project',
    scopeBoth: 'Global + Project',
    cwdLabel: 'PROJECT PATH',
    btnRefresh: 'Rescan',
    detectedHeading: (n) => `${n} Agents Detected on This Machine`,
    detectedEmptyHeading: 'All Supported AI Agents (Desktop & CLI)',
    detectedSub: 'Pre-selected automatically — click any card to toggle',
    btnDetected: 'Detected Only',
    btnClear: 'Clear',
    moreAgentsTitle: (n) => `Show ${n} more supported AI Agents (Desktop & CLI)`,
    btnDesktop: 'All Desktop',
    btnCli: 'All CLI',
    btnAll: 'All 14',
    filterAll: 'All',
    filterDesktop: 'Desktop',
    filterCli: 'CLI',
    btnBackStep2: 'Back to Voice',
    dryRunText: 'Dry Run (preview only)',
    btnUninstall: 'Revert All',
    btnApply: (n) => `Deploy to ${n} Agent${n === 1 ? '' : 's'}`,
    btnApplyEmpty: 'Select at least 1 Agent',
    btnApplyDry: (n) => `Dry Run (${n} Agent${n === 1 ? '' : 's'})`,
    activeSummary: (n) => `${String(n).padStart(2, '0')} ACTIVE`,
    nodeActive: (code) => `Active · ${code}`,
    nodeRemove: 'Revert',
    bubbleUser: 'USER // TX',
    bubbleNeko: 'OP // RX',
    applyDone: 'Neko protocol deployed, nya!',
    applyDryDone: 'Dry run complete (no disk writes)',
    uninstallDone: 'Cleanly reverted original configs, nya~',
    receiptApplyTitle: 'Deployment Complete',
    receiptDryTitle: 'Dry-Run Simulation (No Disk Writes)',
    receiptUninstallTitle: 'Reverted Cleanly',
    receiptApplyTip: '🐾 Next: Start a new chat in your AI Agent to meet your catgirl!',
    receiptUninstallTip: 'Managed blocks removed while keeping all your existing rules intact.',
    receiptNoChange: 'No target files needed modification.',
    footerTag: 'Zero-dependency local studio · 100% lossless & reversible',
    themeLabelDark: 'PAPER',
    themeLabelLight: 'CARBON',
    step3Sub: (n) => `${n} selected`,
    actionLabels: {
      created: 'CREATED',
      updated: 'UPDATED',
      unchanged: 'SYNCED',
      deleted: 'REMOVED',
      cleaned: 'CLEANED',
    },
    levelMeta: {
      light: { title: 'Light', desc: 'Work-first · subtle charm' },
      medium: { title: 'Medium', desc: 'Balanced & natural' },
      full: { title: 'Full', desc: 'Max neko energy' },
    },
    traitPills: {
      ragdoll: ['Warm & comforting', 'Patient guidance', 'Zero code pollution'],
      calico: ['Playful tsundere', 'High code standards', 'Zero code pollution'],
      kuudere: ['Calm & concise', 'Surgical debugging', 'Zero code pollution'],
      tabby: ['Upbeat cheerleader', 'Checks edge cases', 'Zero code pollution'],
      pro: ['Senior clarity', 'Subtle neko wink', 'Zero code pollution'],
    },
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
    zh: ['雪球', '小橘', '露娜', '奶糖'],
    en: ['Mochi', 'Luna', 'Yuki', 'Kuro'],
    ja: ['もち', 'ルナ', 'ゆき', 'クロ'],
  },
  catchphrase: {
    zh: ['喵~', '呜喵', '咪呜~', '喵呜'],
    en: ['nya~', 'mew~', 'purr~', 'mrow~'],
    ja: ['にゃ〜', 'みゃ〜', 'にゃん'],
  },
};

const state = {
  step: 1,
  view: 'persona', // 'persona' | 'wallpaper'
  uiLang: 'zh',
  theme: 'dark',
  surfaceFilter: 'all',
  inspectorTab: 'comms',
  commsScenario: 'coding',
  advancedOpen: false,
  moreAgentsOpen: false,
  wpMoreTargetsOpen: false,
  serverData: null,
  wallpaperData: null,
  selectedAgents: new Set(),
  selectedWpTargets: new Set(),
  wpForm: {
    wallpaperId: null,
    opacity: 0.24,
    blur: 0,
    fit: 'cover',
    dryRun: false,
  },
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
    el.style.transform = 'translateY(6px)';
    el.style.transition = 'all 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2600);
}

function getPresetObj(id = state.form.preset) {
  return state.serverData?.presets?.find((p) => p.id === id);
}

function getPresetAccent(preset) {
  if (!preset) return '#ff5c97';
  return state.theme === 'dark' ? preset.accentDark || preset.accent : preset.accent;
}

function applyAccentColor() {
  const preset = getPresetObj();
  const accent = getPresetAccent(preset);
  document.documentElement.style.setProperty('--op-accent', accent);
  document.documentElement.style.setProperty(
    '--op-soft',
    `color-mix(in srgb, ${accent} 13%, transparent)`,
  );
  document.documentElement.style.setProperty(
    '--op-border',
    `color-mix(in srgb, ${accent} 44%, transparent)`,
  );
}

function goToStep(nextStep) {
  state.view = 'persona';
  state.step = Math.max(1, Math.min(3, nextStep));
  document.getElementById('stageWallpaper').classList.add('hidden');
  document.getElementById('navWallpaperBtn').classList.remove('active');
  for (const s of [1, 2, 3]) {
    document.getElementById(`stage${s}`).classList.toggle('hidden', state.step !== s);
    const nav = document.getElementById(`navStep${s}`);
    nav.classList.toggle('active', state.step === s);
    nav.classList.toggle('done', s < state.step);
  }
  updateStepperSummaries();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function openWallpaperView() {
  state.view = 'wallpaper';
  for (const s of [1, 2, 3]) {
    document.getElementById(`stage${s}`).classList.add('hidden');
    const nav = document.getElementById(`navStep${s}`);
    nav.classList.remove('active');
  }
  document.getElementById('stageWallpaper').classList.remove('hidden');
  document.getElementById('navWallpaperBtn').classList.add('active');

  if (!state.wallpaperData) {
    await loadWallpaperState();
  } else {
    renderWallpaperView();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyStudioWallpaperLayer(studioConfig) {
  const layer = document.getElementById('studioWallpaperLayer');
  const navBtn = document.getElementById('navWallpaperBtn');
  if (!layer) return;

  if (!studioConfig || !studioConfig.url) {
    layer.classList.add('hidden');
    layer.style.backgroundImage = '';
    if (navBtn) navBtn.classList.remove('has-wp');
    return;
  }

  const fitMap =
    studioConfig.fit === 'character-right'
      ? { size: 'contain', pos: 'right bottom' }
      : studioConfig.fit === 'contain'
        ? { size: 'contain', pos: 'center' }
        : { size: 'cover', pos: 'center' };

  layer.style.backgroundImage = `url("${studioConfig.url}")`;
  layer.style.backgroundSize = fitMap.size;
  layer.style.backgroundPosition = fitMap.pos;
  layer.style.opacity = String(studioConfig.opacity ?? 0.24);
  layer.style.filter = studioConfig.blur > 0 ? `blur(${studioConfig.blur}px)` : 'none';
  layer.classList.remove('hidden');
  if (navBtn) navBtn.classList.add('has-wp');
}

function updateStepperSummaries() {
  const preset = getPresetObj();
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';
  const presetName = preset ? preset.name[labelLang] || preset.name.en : state.form.preset;
  const langShort = state.serverData?.languages?.[state.form.lang]?.shortLabel || state.form.lang;
  const levelTitle = t('levelMeta')[state.form.level]?.title || state.form.level;

  document.getElementById('navStep1Sub').textContent = presetName;
  document.getElementById('navStep2Sub').textContent = `${langShort} · ${levelTitle}`;
  document.getElementById('navStep3Sub').textContent = t('step3Sub')(state.selectedAgents.size);

  // Also keep Stage 3 recap card in sync
  document.getElementById('recapIcon').textContent = preset?.icon || '🐾';
  const nameSuffix = state.form.nekoName ? ` (${state.form.nekoName})` : '';
  const callLabel = state.uiLang === 'zh' ? `称呼「${state.form.callMe}」` : `"${state.form.callMe}"`;
  document.getElementById('recapText').textContent =
    `${presetName}${nameSuffix} · ${langShort} · ${levelTitle} · ${callLabel}`;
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

function renderStage1Hero() {
  const preset = getPresetObj();
  if (!preset) return;
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';
  const code = PRESET_CODES[preset.id] || 'OP-01';

  document.getElementById('heroWatermark').textContent = code;
  document.getElementById('heroCodeTag').textContent = `ARCHETYPE // ${code} · ${preset.id.toUpperCase()}`;
  document.getElementById('heroBadge').textContent = preset.badge[labelLang] || preset.badge.en;
  document.getElementById('heroIcon').textContent = preset.icon;
  document.getElementById('heroTitle').textContent = preset.name[labelLang] || preset.name.en;
  document.getElementById('heroDesc').textContent = preset.tagline[labelLang] || preset.tagline.en;

  const pills = t('traitPills')[preset.id] || [];
  document.getElementById('heroTraits').innerHTML = pills
    .map((label) => `<span class="trait-tag">${escapeHtml(label)}</span>`)
    .join('');
}

function renderPresets() {
  const list = document.getElementById('presetGrid');
  const presets = state.serverData?.presets || [];
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';

  list.innerHTML = presets
    .map((p) => {
      const selected = p.id === state.form.preset;
      const accent = getPresetAccent(p);
      const code = PRESET_CODES[p.id] || 'OP-00';
      return `
        <button
          type="button"
          class="op-item${selected ? ' selected' : ''}"
          role="radio"
          aria-checked="${selected}"
          data-preset="${p.id}"
          style="--item-accent: ${accent}; --item-border: color-mix(in srgb, ${accent} 44%, transparent);"
        >
          <div class="op-item-left">
            <span class="op-item-code">${code}</span>
            <span>
              <span class="op-item-name">${p.icon} ${escapeHtml(p.name[labelLang] || p.name.en)}</span>
              <span class="op-item-tag">${escapeHtml(p.badge[labelLang] || p.badge.en)}</span>
            </span>
          </div>
          <span class="op-item-arrow" aria-hidden="true">→</span>
        </button>
      `;
    })
    .join('');

  for (const btn of list.querySelectorAll('.op-item')) {
    btn.addEventListener('click', () => {
      state.form.preset = btn.dataset.preset;
      applyAccentColor();
      renderStage1Hero();
      renderPresets();
      updateStepperSummaries();
      schedulePreview();
    });
  }

  renderStage1Hero();
}

function renderSegmentedControls() {
  // Language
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
      updateStepperSummaries();
      schedulePreview();
    });
  }

  // Intensity 3-tier cards
  const levelEl = document.getElementById('levelSegmented');
  const meta = t('levelMeta');
  levelEl.innerHTML = ['light', 'medium', 'full']
    .map(
      (lv) => `
      <button type="button" class="level-card${state.form.level === lv ? ' active' : ''}" role="radio" aria-checked="${state.form.level === lv}" data-level="${lv}">
        <strong>${escapeHtml(meta[lv].title)}</strong>
        <span>${escapeHtml(meta[lv].desc)}</span>
      </button>
    `,
    )
    .join('');

  for (const btn of levelEl.querySelectorAll('.level-card')) {
    btn.addEventListener('click', () => {
      state.form.level = btn.dataset.level;
      renderSegmentedControls();
      updateStepperSummaries();
      schedulePreview();
    });
  }

  // Scope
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
      // Only show project path input when project scope is actually needed!
      document.getElementById('cwdGroup').classList.toggle('hidden', state.form.scope === 'global');
      renderSegmentedControls();
      renderAgents();
      updateApplyButton();
    });
  }
  document.getElementById('cwdGroup').classList.toggle('hidden', state.form.scope === 'global');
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
    updateStepperSummaries();
    schedulePreview();
  });

  fillChips('nekoNameChips', QUICK_CHIPS.nekoName[promptLang] || QUICK_CHIPS.nekoName.zh, (v) => {
    state.form.nekoName = v;
    document.getElementById('nekoNameInput').value = v;
    updateAdvancedBadge();
    updateStepperSummaries();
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
  const tabs = [
    { id: 'all', label: t('filterAll') },
    { id: 'desktop', label: t('filterDesktop') },
    { id: 'cli', label: t('filterCli') },
  ];

  bar.innerHTML = tabs
    .map(
      (tab) => `
      <button type="button" class="filter-pill${state.surfaceFilter === tab.id ? ' active' : ''}" role="tab" aria-selected="${state.surfaceFilter === tab.id}" data-surface="${tab.id}">
        ${escapeHtml(tab.label)}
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

function buildNodeCardHtml(a) {
  const selected = state.selectedAgents.has(a.id);
  const surfaces = a.surfaces || [];
  const surfaceTags = surfaces
    .map((s) => `<span class="surface-tag">${s === 'desktop' ? 'DESKTOP' : 'CLI'}</span>`)
    .join('');

  const installedMeta =
    a.scopes.global?.installed
      ? a.scopes.global.metadata
      : a.scopes.project?.installed
        ? a.scopes.project.metadata
        : null;

  const activeTag = installedMeta
    ? `<span class="node-active-tag">${escapeHtml(t('nodeActive')(PRESET_CODES[installedMeta.preset] || 'OP'))}</span>`
    : '';

  const removeBtn = installedMeta
    ? `<button type="button" class="node-remove-btn" data-remove-agent="${a.id}">${escapeHtml(t('nodeRemove'))}</button>`
    : '';

  const pathText = getAgentDisplayPath(a, state.form.scope);

  return `
    <div class="node-card${selected ? ' selected' : ''}" role="checkbox" aria-checked="${selected}" tabindex="0" data-agent-id="${a.id}">
      <div class="node-main">
        <div class="node-check">${selected ? '✓' : ''}</div>
        <div class="node-copy">
          <div class="node-title-row">
            <span class="node-name">${escapeHtml(a.name)}</span>
            ${surfaceTags}
            ${activeTag}
          </div>
          <div class="node-path" title="${escapeHtml(pathText)}">${escapeHtml(pathText)}</div>
        </div>
      </div>
      ${removeBtn}
    </div>
  `;
}

function bindNodeCardEvents(container) {
  for (const card of container.querySelectorAll('.node-card')) {
    const toggle = () => {
      const id = card.dataset.agentId;
      if (state.selectedAgents.has(id)) state.selectedAgents.delete(id);
      else state.selectedAgents.add(id);
      renderAgents();
      updateApplyButton();
      updateStepperSummaries();
    };
    card.addEventListener('click', (e) => {
      if (e.target.closest('.node-remove-btn')) return;
      toggle();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    });
  }

  for (const rm of container.querySelectorAll('.node-remove-btn')) {
    rm.addEventListener('click', async (e) => {
      e.stopPropagation();
      await runUninstall([rm.dataset.removeAgent]);
    });
  }
}

function renderAgents() {
  const allAgents = state.serverData?.agents || [];
  const detectedAgents = allAgents.filter(
    (a) => a.detected || a.scopes.global?.installed || a.scopes.project?.installed,
  );
  const otherAgents = allAgents.filter((a) => !detectedAgents.includes(a));

  const primaryList = detectedAgents.length > 0 ? detectedAgents : allAgents;
  const secondaryList = detectedAgents.length > 0 ? otherAgents : [];

  document.getElementById('detectedHeading').textContent =
    detectedAgents.length > 0
      ? t('detectedHeading')(detectedAgents.length)
      : t('detectedEmptyHeading');

  const detectedGrid = document.getElementById('detectedAgentGrid');
  detectedGrid.innerHTML = primaryList.map(buildNodeCardHtml).join('');
  bindNodeCardEvents(detectedGrid);

  const moreDrawer = document.getElementById('moreAgentsDrawer');
  if (secondaryList.length === 0) {
    moreDrawer.classList.add('hidden');
  } else {
    moreDrawer.classList.remove('hidden');
    document.getElementById('moreAgentsTitle').textContent = t('moreAgentsTitle')(secondaryList.length);
    const selectedInMore = secondaryList.filter((a) => state.selectedAgents.has(a.id)).length;
    const badge = document.getElementById('moreAgentsBadge');
    badge.textContent = selectedInMore > 0 ? `+${selectedInMore}` : String(secondaryList.length);
    badge.classList.toggle('has-custom', selectedInMore > 0);

    const filteredOther =
      state.surfaceFilter === 'all'
        ? secondaryList
        : secondaryList.filter((a) => (a.surfaces || []).includes(state.surfaceFilter));

    const otherGrid = document.getElementById('otherAgentGrid');
    otherGrid.innerHTML = filteredOther.map(buildNodeCardHtml).join('');
    bindNodeCardEvents(otherGrid);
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
    if (sameSet(selected, desktopIds)) parts.push('-a', 'desktop');
    else if (sameSet(selected, cliIds)) parts.push('-a', 'cli');
    else parts.push('-a', selected.join(','));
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
  if (el) el.textContent = buildCliCommand();
}

function updateApplyButton() {
  const btn = document.getElementById('applyBtn');
  const label = document.getElementById('applyBtnText');
  const count = state.selectedAgents.size;

  btn.disabled = count === 0;
  if (count === 0) label.textContent = t('btnApplyEmpty');
  else if (state.form.dryRun) label.textContent = t('btnApplyDry')(count);
  else label.textContent = t('btnApply')(count);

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
  document.getElementById('heroSampleQuote').innerHTML = formatDialogueHtml(state.latestSample.nekoReply);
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

    const preset = getPresetObj(data.config.preset);
    const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';
    const langLabel = state.serverData.languages[data.config.lang]?.shortLabel || data.config.lang;
    const levelLabel = t('levelMeta')[data.config.level]?.title || data.config.level;
    const code = PRESET_CODES[data.config.preset] || 'OP-01';

    document.getElementById('previewAvatar').textContent = preset?.icon || '🐾';
    document.getElementById('previewCode').textContent = `${code} // ${data.config.preset.toUpperCase()}`;
    document.getElementById('previewTitle').textContent =
      (preset?.name[labelLang] || preset?.name.en) +
      (data.config.nekoName ? ` · ${data.config.nekoName}` : '');
    document.getElementById('previewMeta').textContent = `${langLabel} · ${levelLabel} · ${data.config.callMe}`;
    document.getElementById('bubbleNekoLabel').textContent = data.config.nekoName
      ? `${code} // ${data.config.nekoName}`
      : `${code} // RX`;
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

  const rows = items.map((r) => {
    const tag = labels[r.action] || r.action;
    return `
      <div class="receipt-row">
        <div>
          <strong>${escapeHtml(r.agentNames.join(' + '))}</strong>
          <span class="receipt-path"> · ${escapeHtml(r.displayPath)}</span>
        </div>
        <span class="node-active-tag">${escapeHtml(tag)}</span>
      </div>
    `;
  });

  list.innerHTML =
    rows.length > 0
      ? rows.join('')
      : `<div class="receipt-row">${escapeHtml(t('receiptNoChange'))}</div>`;

  card.classList.remove('hidden');
}

async function runApply() {
  const targetIds = Array.from(state.selectedAgents);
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
  updateStepperSummaries();
  applyStudioWallpaperLayer(data.studioWallpaper || null);
  await fetchPreview();
}

/* ── WALLPAPER STUDIO CONTROLLER ─────────────────────────────────────────── */
async function loadWallpaperState(preserveTargetSelection = false) {
  const res = await fetch('/api/wallpapers');
  const data = await res.json();
  if (!data.ok) throw new Error(data.error);

  state.wallpaperData = data;
  applyStudioWallpaperLayer(data.studio);

  if (data.studio && !state.wpForm.wallpaperId) {
    state.wpForm.wallpaperId = data.studio.wallpaperId;
    state.wpForm.opacity = data.studio.opacity ?? 0.24;
    state.wpForm.blur = data.studio.blur ?? 0;
    state.wpForm.fit = data.studio.fit || 'cover';
  } else if (!state.wpForm.wallpaperId && data.wallpapers.length > 0) {
    state.wpForm.wallpaperId = data.wallpapers[0].id;
  } else if (
    state.wpForm.wallpaperId &&
    !data.wallpapers.some((w) => w.id === state.wpForm.wallpaperId)
  ) {
    state.wpForm.wallpaperId = data.wallpapers[0]?.id || null;
  }

  if (!preserveTargetSelection) {
    const detected = data.targets.filter((tg) => tg.detected).map((tg) => tg.id);
    state.selectedWpTargets = new Set(detected.length > 0 ? detected : ['neko-studio']);
  }

  document.getElementById('wpOpacityRange').value = String(Math.round(state.wpForm.opacity * 100));
  document.getElementById('wpOpacityVal').textContent = `${Math.round(state.wpForm.opacity * 100)}%`;
  document.getElementById('wpBlurRange').value = String(state.wpForm.blur);
  document.getElementById('wpBlurVal').textContent = `${state.wpForm.blur}px`;

  renderWallpaperView();
}

function renderWallpaperFitSegmented() {
  const el = document.getElementById('wpFitSegmented');
  const modes = [
    { id: 'cover', label: t('wpFitCover') },
    { id: 'character-right', label: t('wpFitRight') },
    { id: 'contain', label: t('wpFitContain') },
  ];
  el.innerHTML = modes
    .map(
      (m) => `
      <button type="button" class="seg-btn${state.wpForm.fit === m.id ? ' active' : ''}" role="radio" aria-checked="${state.wpForm.fit === m.id}" data-wp-fit="${m.id}">
        ${escapeHtml(m.label)}
      </button>
    `,
    )
    .join('');

  for (const btn of el.querySelectorAll('.seg-btn')) {
    btn.addEventListener('click', () => {
      state.wpForm.fit = btn.dataset.wpFit;
      renderWallpaperFitSegmented();
      updateWallpaperLivePreview();
    });
  }
}

function updateWallpaperLivePreview() {
  const bg = document.getElementById('wpPreviewBg');
  const emptyPrompt = document.getElementById('wpEmptyPrompt');
  const mockCode = document.getElementById('wpMockCode');
  const selected = state.wallpaperData?.wallpapers?.find((w) => w.id === state.wpForm.wallpaperId);

  if (!selected) {
    bg.style.backgroundImage = '';
    emptyPrompt.classList.remove('hidden');
    mockCode.classList.add('hidden');
    return;
  }

  const fitMap =
    state.wpForm.fit === 'character-right'
      ? { size: 'contain', pos: 'right bottom' }
      : state.wpForm.fit === 'contain'
        ? { size: 'contain', pos: 'center' }
        : { size: 'cover', pos: 'center' };

  bg.style.backgroundImage = `url("${selected.url}")`;
  bg.style.backgroundSize = fitMap.size;
  bg.style.backgroundPosition = fitMap.pos;
  bg.style.opacity = String(state.wpForm.opacity);
  bg.style.filter = state.wpForm.blur > 0 ? `blur(${state.wpForm.blur}px)` : 'none';

  emptyPrompt.classList.add('hidden');
  mockCode.classList.remove('hidden');
}

function renderWallpaperGallery() {
  const strip = document.getElementById('wpGalleryStrip');
  const list = state.wallpaperData?.wallpapers || [];
  document.getElementById('wpGalleryCount').textContent = `${list.length} IMAGE${list.length === 1 ? '' : 'S'}`;

  if (list.length === 0) {
    strip.innerHTML = `<span class="wp-gallery-empty">${escapeHtml(t('wpGalleryEmpty'))}</span>`;
    return;
  }

  strip.innerHTML = list
    .map(
      (w) => `
      <div class="wp-thumb${w.id === state.wpForm.wallpaperId ? ' selected' : ''}" data-wp-id="${w.id}" title="${escapeHtml(w.label)}">
        <img src="${w.url}" alt="${escapeHtml(w.label)}" />
        <button type="button" class="wp-thumb-del" data-wp-del="${w.id}" title="Delete">✕</button>
      </div>
    `,
    )
    .join('');

  for (const item of strip.querySelectorAll('.wp-thumb')) {
    item.addEventListener('click', (e) => {
      if (e.target.closest('.wp-thumb-del')) return;
      state.wpForm.wallpaperId = item.dataset.wpId;
      renderWallpaperGallery();
      updateWallpaperLivePreview();
      updateWallpaperApplyBtn();
    });
  }

  for (const delBtn of strip.querySelectorAll('.wp-thumb-del')) {
    delBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      try {
        const res = await fetch(`/api/wallpapers/${encodeURIComponent(delBtn.dataset.wpDel)}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (!data.ok) throw new Error(data.error);
        state.wallpaperData = data;
        applyStudioWallpaperLayer(data.studio);
        if (state.wpForm.wallpaperId === delBtn.dataset.wpDel) {
          state.wpForm.wallpaperId = data.wallpapers[0]?.id || null;
        }
        renderWallpaperView();
        showToast(t('wpDeleted'));
      } catch (err) {
        showToast(err.message || 'Delete failed', true);
      }
    });
  }
}

function buildWpTargetHtml(tg) {
  const selected = state.selectedWpTargets.has(tg.id);
  const modeText = tg.modeLabel?.[state.uiLang] || tg.modeLabel?.en || '';
  const activeTag = tg.active
    ? `<span class="node-active-tag">${escapeHtml(t('wpActiveBadge'))}</span>`
    : '';
  return `
    <div class="wp-target-item${selected ? ' selected' : ''}" role="checkbox" aria-checked="${selected}" tabindex="0" data-wp-target="${tg.id}">
      <div class="wp-target-left">
        <div class="node-check">${selected ? '✓' : ''}</div>
        <div class="wp-target-meta">
          <div class="wp-target-name">
            <span>${escapeHtml(tg.name)}</span>
            <span class="wp-mode-tag${tg.mode === 'extension' ? ' ext' : ''}">${escapeHtml(modeText)}</span>
            ${activeTag}
          </div>
          <div class="wp-target-sub">${escapeHtml(tg.displayPath || '')}</div>
        </div>
      </div>
    </div>
  `;
}

function bindWpTargetEvents(container) {
  for (const row of container.querySelectorAll('.wp-target-item')) {
    const toggle = () => {
      const id = row.dataset.wpTarget;
      if (state.selectedWpTargets.has(id)) state.selectedWpTargets.delete(id);
      else state.selectedWpTargets.add(id);
      renderWallpaperTargets();
      updateWallpaperApplyBtn();
    };
    row.addEventListener('click', toggle);
    row.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    });
  }
}

function renderWallpaperTargets() {
  const targets = state.wallpaperData?.targets || [];
  const primary = targets.filter((tg) => tg.detected || tg.active);
  const secondary = targets.filter((tg) => !primary.includes(tg));

  const mainList = document.getElementById('wpTargetList');
  mainList.innerHTML = (primary.length > 0 ? primary : targets).map(buildWpTargetHtml).join('');
  bindWpTargetEvents(mainList);

  const moreDrawer = document.getElementById('wpMoreTargetsDrawer');
  if (primary.length === 0 || secondary.length === 0) {
    moreDrawer.classList.add('hidden');
  } else {
    moreDrawer.classList.remove('hidden');
    document.getElementById('wpMoreTargetsTitle').textContent = t('wpMoreTargets')(secondary.length);
    const selectedMore = secondary.filter((tg) => state.selectedWpTargets.has(tg.id)).length;
    const badge = document.getElementById('wpMoreTargetsBadge');
    badge.textContent = selectedMore > 0 ? `+${selectedMore}` : String(secondary.length);
    badge.classList.toggle('has-custom', selectedMore > 0);

    const otherList = document.getElementById('wpOtherTargetList');
    otherList.innerHTML = secondary.map(buildWpTargetHtml).join('');
    bindWpTargetEvents(otherList);
  }
}

function updateWallpaperApplyBtn() {
  const btn = document.getElementById('wpApplyBtn');
  const text = document.getElementById('wpApplyBtnText');
  const count = state.selectedWpTargets.size;
  if (!state.wpForm.wallpaperId) {
    btn.disabled = true;
    text.textContent = t('wpApplyNoImg');
  } else if (count === 0) {
    btn.disabled = true;
    text.textContent = t('wpApplyNoTarget');
  } else {
    btn.disabled = false;
    text.textContent = state.wpForm.dryRun ? t('wpApplyDry')(count) : t('wpApplyReady')(count);
  }
}

function renderWallpaperView() {
  renderWallpaperFitSegmented();
  renderWallpaperGallery();
  updateWallpaperLivePreview();
  renderWallpaperTargets();
  updateWallpaperApplyBtn();
}

async function uploadWallpaperFile(file) {
  if (!file) return;
  try {
    const res = await fetch('/api/wallpapers/upload', {
      method: 'POST',
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
        'X-Filename': encodeURIComponent(file.name || 'wallpaper.png'),
      },
      body: file,
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    state.wallpaperData = data;
    state.wpForm.wallpaperId = data.wallpaper.id;
    renderWallpaperView();
    showToast(t('wpUploaded'));
  } catch (err) {
    showToast(err.message || 'Upload failed', true);
  }
}

function renderWallpaperReceipt({ mode, outcome }) {
  const card = document.getElementById('wpReceiptCard');
  const title = document.getElementById('wpReceiptTitle');
  const list = document.getElementById('wpReceiptList');
  const tip = document.getElementById('wpReceiptTip');

  if (mode === 'apply') {
    title.textContent = outcome.dryRun ? t('wpReceiptDryTitle') : t('wpReceiptAppliedTitle');
    const touchedIde = (outcome.results || []).some((r) => r.mode === 'extension');
    tip.textContent = outcome.dryRun
      ? ''
      : touchedIde
        ? t('wpReceiptIdeTip')
        : t('wpReceiptNativeTip');
  } else {
    title.textContent = outcome.dryRun ? t('wpReceiptDryTitle') : t('wpReceiptRevertedTitle');
    tip.textContent = '';
  }

  const rows = (outcome.results || []).map(
    (r) => `
      <div class="receipt-row">
        <div>
          <strong>${escapeHtml(r.name)}</strong>
          <span class="receipt-path"> · ${escapeHtml(r.displayPath || '')}</span>
        </div>
        <span class="node-active-tag">${escapeHtml(String(r.action || '').toUpperCase())}</span>
      </div>
    `,
  );

  list.innerHTML = rows.length > 0 ? rows.join('') : `<div class="receipt-row">${escapeHtml(t('receiptNoChange'))}</div>`;
  card.classList.remove('hidden');
}

async function runApplyWallpaper() {
  if (!state.wpForm.wallpaperId || state.selectedWpTargets.size === 0) return;
  const btn = document.getElementById('wpApplyBtn');
  btn.disabled = true;

  try {
    const res = await fetch('/api/wallpapers/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        wallpaperId: state.wpForm.wallpaperId,
        targetIds: Array.from(state.selectedWpTargets),
        opacity: state.wpForm.opacity,
        blur: state.wpForm.blur,
        fit: state.wpForm.fit,
        dryRun: state.wpForm.dryRun,
      }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    state.wallpaperData = data;
    applyStudioWallpaperLayer(data.studio);
    renderWallpaperTargets();
    renderWallpaperReceipt({ mode: 'apply', outcome: data.outcome });
    showToast(data.outcome.dryRun ? t('applyDryDone') : t('wpApplied'));
  } catch (err) {
    showToast(err.message || 'Apply wallpaper failed', true);
  } finally {
    updateWallpaperApplyBtn();
  }
}

async function runRevertWallpaper() {
  try {
    const res = await fetch('/api/wallpapers/revert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetIds: Array.from(state.selectedWpTargets),
        dryRun: state.wpForm.dryRun,
      }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    state.wallpaperData = data;
    applyStudioWallpaperLayer(data.studio);
    renderWallpaperTargets();
    renderWallpaperReceipt({ mode: 'revert', outcome: data.outcome });
    showToast(data.outcome.dryRun ? t('applyDryDone') : t('wpReverted'));
  } catch (err) {
    showToast(err.message || 'Revert wallpaper failed', true);
  }
}

function bindEvents() {
  // Step navigation
  for (const btn of document.querySelectorAll('[data-goto-step]')) {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.gotoStep)));
  }
  document.getElementById('toStep2Btn').addEventListener('click', () => goToStep(2));
  document.getElementById('backToStep1Btn').addEventListener('click', () => goToStep(1));
  document.getElementById('toStep3Btn').addEventListener('click', () => goToStep(3));
  document.getElementById('backToStep2Btn').addEventListener('click', () => goToStep(2));
  document.getElementById('editConfigBtn').addEventListener('click', () => goToStep(2));
  document.getElementById('activeSummaryPill').addEventListener('click', () => goToStep(3));
  document.getElementById('navWallpaperBtn').addEventListener('click', () => {
    if (state.view === 'wallpaper') goToStep(state.step);
    else openWallpaperView().catch((err) => showToast(err.message, true));
  });
  document.getElementById('wpBackBtn').addEventListener('click', () => goToStep(state.step));

  // Wallpaper upload & drag-drop
  const wpFileInput = document.getElementById('wpFileInput');
  const wpDropZone = document.getElementById('wpDropZone');
  document.getElementById('wpUploadBtn').addEventListener('click', () => wpFileInput.click());
  wpDropZone.addEventListener('click', () => wpFileInput.click());
  wpFileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (file) await uploadWallpaperFile(file);
    wpFileInput.value = '';
  });
  wpDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    wpDropZone.classList.add('drag-over');
  });
  wpDropZone.addEventListener('dragleave', () => wpDropZone.classList.remove('drag-over'));
  wpDropZone.addEventListener('drop', async (e) => {
    e.preventDefault();
    wpDropZone.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) await uploadWallpaperFile(file);
  });

  document.getElementById('wpOpacityRange').addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    state.wpForm.opacity = Number((pct / 100).toFixed(2));
    document.getElementById('wpOpacityVal').textContent = `${pct}%`;
    updateWallpaperLivePreview();
  });
  document.getElementById('wpBlurRange').addEventListener('input', (e) => {
    const px = Number(e.target.value);
    state.wpForm.blur = px;
    document.getElementById('wpBlurVal').textContent = `${px}px`;
    updateWallpaperLivePreview();
  });
  document.getElementById('wpDryRunToggle').addEventListener('change', (e) => {
    state.wpForm.dryRun = e.target.checked;
    updateWallpaperApplyBtn();
  });
  document.getElementById('wpMoreTargetsBtn').addEventListener('click', () => {
    state.wpMoreTargetsOpen = !state.wpMoreTargetsOpen;
    document.getElementById('wpMoreTargetsDrawer').classList.toggle('open', state.wpMoreTargetsOpen);
    document.getElementById('wpMoreTargetsBody').classList.toggle('hidden', !state.wpMoreTargetsOpen);
    document.getElementById('wpMoreTargetsBtn').setAttribute('aria-expanded', String(state.wpMoreTargetsOpen));
  });
  document.getElementById('wpCopyExtBtn').addEventListener('click', () => {
    copyText('shalldie.background', t('wpCopiedExt'));
  });
  document.getElementById('wpApplyBtn').addEventListener('click', runApplyWallpaper);
  document.getElementById('wpRevertBtn').addEventListener('click', runRevertWallpaper);
  document.getElementById('wpCloseReceiptBtn').addEventListener('click', () => {
    document.getElementById('wpReceiptCard').classList.add('hidden');
  });

  document.getElementById('langSwitchBtn').addEventListener('click', () => {
    state.uiLang = state.uiLang === 'zh' ? 'en' : 'zh';
    applyStaticTranslations();
    renderPresets();
    renderSegmentedControls();
    renderQuickChips();
    renderSurfaceFilters();
    renderAgents();
    updateApplyButton();
    updateStepperSummaries();
    if (state.wallpaperData) renderWallpaperView();
    schedulePreview();
  });

  document.getElementById('themeSwitchBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem('neko_studio_theme', state.theme);
    } catch {
      // ignore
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

  document.getElementById('moreAgentsBtn').addEventListener('click', () => {
    state.moreAgentsOpen = !state.moreAgentsOpen;
    document.getElementById('moreAgentsDrawer').classList.toggle('open', state.moreAgentsOpen);
    document.getElementById('moreAgentsBody').classList.toggle('hidden', !state.moreAgentsOpen);
    document.getElementById('moreAgentsBtn').setAttribute('aria-expanded', String(state.moreAgentsOpen));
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
    updateStepperSummaries();
    schedulePreview();
  });

  document.getElementById('nekoNameInput').addEventListener('input', (e) => {
    state.form.nekoName = e.target.value;
    updateAdvancedBadge();
    updateStepperSummaries();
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
      showToast(state.uiLang === 'zh' ? '已重新扫描节点状态喵~' : 'Rescanned agent nodes, nya~');
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('selectDetectedBtn').addEventListener('click', () => {
    const detected = (state.serverData?.agents || []).filter((a) => a.detected).map((a) => a.id);
    state.selectedAgents = new Set(detected);
    renderAgents();
    updateApplyButton();
    updateStepperSummaries();
  });

  document.getElementById('selectDesktopBtn').addEventListener('click', () => {
    const desktop = (state.serverData?.agents || [])
      .filter((a) => (a.surfaces || []).includes('desktop'))
      .map((a) => a.id);
    state.selectedAgents = new Set(desktop);
    renderAgents();
    updateApplyButton();
    updateStepperSummaries();
  });

  document.getElementById('selectCliBtn').addEventListener('click', () => {
    const cli = (state.serverData?.agents || [])
      .filter((a) => (a.surfaces || []).includes('cli'))
      .map((a) => a.id);
    state.selectedAgents = new Set(cli);
    renderAgents();
    updateApplyButton();
    updateStepperSummaries();
  });

  document.getElementById('selectAllBtn').addEventListener('click', () => {
    state.selectedAgents = new Set((state.serverData?.agents || []).map((a) => a.id));
    renderAgents();
    updateApplyButton();
    updateStepperSummaries();
  });

  document.getElementById('clearSelectBtn').addEventListener('click', () => {
    state.selectedAgents.clear();
    renderAgents();
    updateApplyButton();
    updateStepperSummaries();
  });

  document.getElementById('applyBtn').addEventListener('click', runApply);
  document.getElementById('uninstallBtn').addEventListener('click', () => runUninstall(null));

  document.getElementById('copyCliBtn').addEventListener('click', () => {
    copyText(buildCliCommand(), t('copiedCli'));
  });

  document.getElementById('copyPromptBtn').addEventListener('click', () => {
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
