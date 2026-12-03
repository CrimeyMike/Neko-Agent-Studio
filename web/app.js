const I18N = {
  zh: {
    navStep1: '选择人格',
    navStep2: '调校语气',
    navStep3: '部署到客户端',
    navWallpaper: '自定义背景',

    stage1Eyebrow: '第一步 · 选择人格',
    stage1TitleLead: '挑一只合拍的猫娘。',
    stage1TitleSub: '五种鲜明性格，同样可靠的工程水准。',
    pickerTitle: '五种性格预设',
    railHint: '点按切换预览',
    voiceSampleLabel: '实时语气示例',
    voiceSampleLive: '实时试听',
    stage1Summary: (name) => `已选「${name}」· 下一步可微调称呼、语言与语气浓度`,
    btnNextStep2: '继续，调校语气',

    stage2Eyebrow: '第二步 · 调校语气',
    stage2TitleLead: '每一个细节，恰到好处。',
    stage2TitleSub: '称呼、浓度与表达方式，右侧实时呈现。',
    promptLangLabel: '对话语言',
    levelLabel: '猫娘浓度',
    callMeLabel: '希望她怎么称呼你',
    advancedTitle: '更多个性化选项 · 昵称、口癖与补充设定',
    advancedDefault: '默认',
    advancedCount: (n) => `已自定义 ${n} 项`,
    nekoNameLabel: '猫娘昵称（可选）',
    nekoNamePlaceholder: '例如：雪球、小橘或露娜',
    catchphraseLabel: '专属口癖（可选）',
    catchphrasePlaceholder: '留空沿用预设（如 喵~）',
    allowActionsText: '动作描写',
    allowActionsSub: '例如 *(轻轻晃着尾巴)*',
    allowKaomojiText: '颜文字',
    allowKaomojiSub: '例如 (=^･ω･^=)',
    customNotesLabel: '补充设定（可选）',
    customNotesPlaceholder: '例如：每次修完 Bug 后提醒我喝口水；解释代码保持简洁清晰。',
    tabCommsLabel: '实时对话',
    tabPayloadLabel: '规则源码',
    scenarioLabel: '对话场景',
    scenCoding: '开发排障',
    scenCasual: '日常问候',
    guardrailNote: '工程护栏已开启 · 代码、终端命令、JSON 与报错原文始终保持纯净专业。',
    payloadStats: (chars, tokens) => `${chars} 字符 · 约 ${tokens} Tokens`,
    btnCopy: '复制完整提示词',
    copied: '已复制完整提示词',
    btnBackStep1: '返回选择人格',
    btnNextStep3: '继续，选择客户端',

    stage3Eyebrow: '第三步 · 部署到客户端',
    stage3TitleLead: '一键同步，处处默契。',
    stage3TitleSub: '自动识别桌面端与 CLI，安全无损随时可还原。',
    recapKicker: '当前待同步配置',
    btnCopyCli: '复制 CLI 命令',
    copiedCli: '已复制一键 CLI 命令',
    btnEditConfig: '修改设定',
    scopeLabel: '生效范围',
    scopeGlobal: '全局生效（推荐）',
    scopeProject: '仅当前项目',
    scopeBoth: '全局与项目',
    cwdLabel: '项目目录',
    btnRefresh: '重新扫描',
    rescanned: '已重新扫描本机客户端状态',
    detectedHeading: (n) => `本机已检测到 ${n} 款客户端`,
    detectedEmptyHeading: '全部支持的 AI 客户端（桌面端与 CLI）',
    detectedSub: '已为你自动勾选，点按卡片可自由开启或取消',
    btnDetected: '仅选已检测',
    btnClear: '清空',
    moreAgentsTitle: (n) => `展开其余 ${n} 款支持的 AI 客户端`,
    btnDesktop: '全选桌面端',
    btnCli: '全选 CLI',
    btnAll: '全部 14 款',
    filterAll: '全部',
    filterDesktop: '桌面端',
    filterCli: 'CLI',
    surfaceDesktop: '桌面端',
    surfaceCli: 'CLI',
    btnBackStep2: '返回调校语气',
    dryRunText: '仅演练预览',
    btnUninstall: '无损还原',
    btnApply: (n) => `部署到 ${n} 款客户端`,
    btnApplyEmpty: '请至少选择 1 款客户端',
    btnApplyDry: (n) => `演练预览（${n} 款客户端）`,
    activeSummary: (n) => `已启用 ${n} 项`,
    nodeActive: (name) => `已启用 · ${name}`,
    nodeRemove: '还原',
    applyDone: '已成功同步到所选客户端',
    applyDryDone: '演练完成，未写入任何文件',
    uninstallDone: '已无损还原原始配置',
    receiptApplyTitle: '同步完成',
    receiptDryTitle: '演练计划（未写入磁盘）',
    receiptUninstallTitle: '已无损还原',
    receiptApplyTip: '打开对应的 AI 客户端新建一段对话，即可体验全新语气。',
    receiptUninstallTip: '已精准移除猫娘规则区块，你原有的所有配置均保持完好。',
    receiptNoChange: '当前没有需要修改或还原的文件。',

    wpEyebrow: '个性化外观 · 自定义背景',
    wpTitleLead: '把喜欢的角色，放进工作台。',
    wpTitleSub: '实时预览代码视野，一键同步至你的客户端。',
    wpPreviewTitle: '代码叠加实时预览',
    wpPreviewSub: '点击画布或拖入图片即可上传，100% 保存在本机',
    wpBtnUpload: '上传图片',
    wpLiveTag: '实时预览',
    wpDropTitle: '拖入或点击上传角色图片（如希露菲等二次元立绘）',
    wpDropSub: '支持 PNG、JPG、WEBP、GIF · 最大 15 MB · 仅存于本地',
    wpGalleryLabel: '已上传壁纸',
    wpGalleryCount: (n) => `${n} 张图片`,
    wpGalleryEmpty: '还没有上传图片，点按上方画布选择喜欢的角色壁纸。',
    wpFitLabel: '构图与角色定位',
    wpFitCover: '全屏铺满',
    wpFitRight: '右下立绘',
    wpFitContain: '居中适应',
    wpOpacityLabel: '背景可见度',
    wpBlurLabel: '柔焦模糊',
    wpTargetsLabel: '同步到以下客户端',
    wpCopyExt: '复制 IDE 扩展 ID',
    wpCopiedExt: '已复制 shalldie.background，在 IDE 扩展商店安装一次即可生效',
    wpMoreTargets: (n) => `展开其余 ${n} 款支持的 IDE 与终端`,
    wpBtnBack: '返回人格设置',
    wpBtnRevert: '还原默认背景',
    wpApplyNoImg: '请先上传并选择图片',
    wpApplyNoTarget: '请至少选择 1 个客户端',
    wpApplyReady: (n) => `应用到 ${n} 个客户端`,
    wpApplyDry: (n) => `演练预览（${n} 个客户端）`,
    wpUploaded: '图片已添加到本地壁纸库',
    wpDeleted: '已从壁纸库移除该图片',
    wpApplied: '自定义客户端背景已生效',
    wpReverted: '已无损还原默认背景',
    wpReceiptAppliedTitle: '背景已应用',
    wpReceiptDryTitle: '演练计划（未写入磁盘）',
    wpReceiptRevertedTitle: '已还原默认背景',
    wpReceiptIdeTip:
      'Neko Studio 与 Windows Terminal 即刻生效；Antigravity / VS Code / Cursor 首次使用需在扩展商店安装 Background (shalldie.background) 并重载一次，之后换图均可一键同步。',
    wpReceiptNativeTip: '背景已生效，切回对应终端或面板即可欣赏。',
    wpActiveBadge: '已生效',

    footerTag: '纯本地零依赖运行，安全写入且随时无损还原',
    themeToDark: '深色',
    themeToLight: '浅色',
    actionLabels: {
      created: '已创建',
      updated: '已更新',
      unchanged: '已同步',
      deleted: '已移除',
      cleaned: '已还原',
      skipped: '已跳过',
    },
    levelMeta: {
      light: { title: '微甜', desc: '专业优先 · 偶尔点缀' },
      medium: { title: '标准', desc: '自然治愈 · 恰到好处' },
      full: { title: '全糖', desc: '萌度拉满 · 灵动陪伴' },
    },
    traitPills: {
      ragdoll: ['语气温软治愈', '耐心循循善诱', '零代码污染'],
      calico: ['嘴硬心软反差萌', '极致代码洁癖', '零代码污染'],
      kuudere: ['淡定优雅克制', '一针见血排障', '零代码污染'],
      tabby: ['元气热情小太阳', '主动覆盖边界', '零代码污染'],
      pro: ['资深工程师效率', '极简轻点缀', '零代码污染'],
    },
    notesPresets: [
      '每次修完 Bug 后提醒我喝口水休息一下',
      '回答尽量简短直接，突出重点',
      '遇到报错先说明根因，再给出修复代码',
    ],
  },

  en: {
    navStep1: 'Persona',
    navStep2: 'Tone',
    navStep3: 'Deploy',
    navWallpaper: 'Wallpaper',

    stage1Eyebrow: 'Step 1 · Personality',
    stage1TitleLead: 'Choose your companion.',
    stage1TitleSub: 'Five distinct personalities. One engineering standard.',
    pickerTitle: 'Five Personalities',
    railHint: 'Select to preview',
    voiceSampleLabel: 'Live voice sample',
    voiceSampleLive: 'Live',
    stage1Summary: (name) => `${name} selected — fine-tune language, address, and intensity next`,
    btnNextStep2: 'Continue to Tone',

    stage2Eyebrow: 'Step 2 · Tone & Voice',
    stage2TitleLead: 'Fine-tuned to your style.',
    stage2TitleSub: 'Shape every detail, previewed live.',
    promptLangLabel: 'Conversation Language',
    levelLabel: 'Persona Intensity',
    callMeLabel: 'How she addresses you',
    advancedTitle: 'More Personalization · Nickname, Catchphrase & Notes',
    advancedDefault: 'Default',
    advancedCount: (n) => `${n} Custom`,
    nekoNameLabel: 'Nickname (Optional)',
    nekoNamePlaceholder: 'e.g. Mochi, Luna, or Yuki',
    catchphraseLabel: 'Catchphrase (Optional)',
    catchphrasePlaceholder: 'Leave blank for default (e.g. nya~)',
    allowActionsText: 'Action cues',
    allowActionsSub: 'e.g. *(swishes fluffy tail)*',
    allowKaomojiText: 'Kaomoji',
    allowKaomojiSub: 'e.g. (=^･ω･^=)',
    customNotesLabel: 'Additional Guidance (Optional)',
    customNotesPlaceholder: 'e.g. Remind me to hydrate after fixing bugs; keep answers crisp.',
    tabCommsLabel: 'Live Chat',
    tabPayloadLabel: 'Rule Source',
    scenarioLabel: 'Scenario',
    scenCoding: 'Debugging',
    scenCasual: 'Greeting',
    guardrailNote:
      'Engineering Guardrails active — code, commands, JSON, and error logs stay 100% clean.',
    payloadStats: (chars, tokens) => `${chars} chars · ~${tokens} tokens`,
    btnCopy: 'Copy Full Prompt',
    copied: 'Persona prompt copied',
    btnBackStep1: 'Back to Persona',
    btnNextStep3: 'Continue to Deploy',

    stage3Eyebrow: 'Step 3 · Deploy',
    stage3TitleLead: 'Ready everywhere you build.',
    stage3TitleSub: 'Lossless, safe, and instantly reversible.',
    recapKicker: 'Ready to sync',
    btnCopyCli: 'Copy CLI Command',
    copiedCli: 'One-line CLI command copied',
    btnEditConfig: 'Edit Settings',
    scopeLabel: 'Install Scope',
    scopeGlobal: 'Global (Recommended)',
    scopeProject: 'Current Project',
    scopeBoth: 'Global & Project',
    cwdLabel: 'Project Folder',
    btnRefresh: 'Rescan',
    rescanned: 'Rescanned installed clients',
    detectedHeading: (n) => `${n} Clients Detected on This Machine`,
    detectedEmptyHeading: 'All Supported AI Clients (Desktop & CLI)',
    detectedSub: 'Pre-selected automatically — click any card to toggle',
    btnDetected: 'Detected Only',
    btnClear: 'Clear',
    moreAgentsTitle: (n) => `Show ${n} more supported AI clients`,
    btnDesktop: 'All Desktop',
    btnCli: 'All CLI',
    btnAll: 'All 14',
    filterAll: 'All',
    filterDesktop: 'Desktop',
    filterCli: 'CLI',
    surfaceDesktop: 'Desktop',
    surfaceCli: 'CLI',
    btnBackStep2: 'Back to Tone',
    dryRunText: 'Dry Run preview',
    btnUninstall: 'Revert All',
    btnApply: (n) => `Deploy to ${n} Client${n === 1 ? '' : 's'}`,
    btnApplyEmpty: 'Select at least 1 client',
    btnApplyDry: (n) => `Dry Run (${n} Client${n === 1 ? '' : 's'})`,
    activeSummary: (n) => `${n} Active`,
    nodeActive: (name) => `Active · ${name}`,
    nodeRemove: 'Revert',
    applyDone: 'Synced to selected clients',
    applyDryDone: 'Dry run complete — no files modified',
    uninstallDone: 'Original configurations restored',
    receiptApplyTitle: 'Sync Complete',
    receiptDryTitle: 'Dry-Run Plan (No Files Written)',
    receiptUninstallTitle: 'Restored Cleanly',
    receiptApplyTip: 'Start a new chat in your AI client to meet your companion.',
    receiptUninstallTip: 'Managed blocks removed while keeping all your existing rules intact.',
    receiptNoChange: 'No target files needed modification.',

    wpEyebrow: 'Appearance · Client Wallpaper',
    wpTitleLead: 'Make your workspace yours.',
    wpTitleSub: 'Preview live over code. Sync in one click.',
    wpPreviewTitle: 'Live Code Overlay Preview',
    wpPreviewSub: 'Click canvas or drop an image to upload — stored 100% locally',
    wpBtnUpload: 'Upload Image',
    wpLiveTag: 'Live Preview',
    wpDropTitle: 'Drop or click to upload custom artwork (anime characters, portraits, etc.)',
    wpDropSub: 'PNG, JPG, WEBP, GIF · Up to 15 MB · Stored locally only',
    wpGalleryLabel: 'Uploaded Wallpapers',
    wpGalleryCount: (n) => `${n} Image${n === 1 ? '' : 's'}`,
    wpGalleryEmpty: 'No images uploaded yet — click above to add your favorite artwork.',
    wpFitLabel: 'Layout & Framing',
    wpFitCover: 'Fullscreen Cover',
    wpFitRight: 'Corner Portrait',
    wpFitContain: 'Centered Fit',
    wpOpacityLabel: 'Visibility',
    wpBlurLabel: 'Soft Blur',
    wpTargetsLabel: 'Sync to Clients',
    wpCopyExt: 'Copy IDE Extension ID',
    wpCopiedExt: 'Copied "shalldie.background" — install once in your IDE marketplace',
    wpMoreTargets: (n) => `Show ${n} more supported IDEs & terminals`,
    wpBtnBack: 'Back to Persona',
    wpBtnRevert: 'Restore Default',
    wpApplyNoImg: 'Upload & select an image first',
    wpApplyNoTarget: 'Select at least 1 client',
    wpApplyReady: (n) => `Apply to ${n} Client${n === 1 ? '' : 's'}`,
    wpApplyDry: (n) => `Dry Run (${n} Client${n === 1 ? '' : 's'})`,
    wpUploaded: 'Image added to local wallpaper library',
    wpDeleted: 'Image removed from library',
    wpApplied: 'Custom client background applied',
    wpReverted: 'Default background restored',
    wpReceiptAppliedTitle: 'Background Applied',
    wpReceiptDryTitle: 'Dry-Run Plan (No Files Written)',
    wpReceiptRevertedTitle: 'Default Background Restored',
    wpReceiptIdeTip:
      'Neko Studio & Windows Terminal update immediately. For Antigravity, VS Code, or Cursor, install "Background" (shalldie.background) once and reload — future changes sync in one click.',
    wpReceiptNativeTip: 'Applied! Switch back to your studio or terminal to enjoy it.',
    wpActiveBadge: 'Active',

    footerTag: 'Zero-dependency local studio · Safe, lossless & reversible',
    themeToDark: 'Dark',
    themeToLight: 'Light',
    actionLabels: {
      created: 'Created',
      updated: 'Updated',
      unchanged: 'Synced',
      deleted: 'Removed',
      cleaned: 'Restored',
      skipped: 'Skipped',
    },
    levelMeta: {
      light: { title: 'Light', desc: 'Work-first · subtle charm' },
      medium: { title: 'Medium', desc: 'Balanced & natural' },
      full: { title: 'Full', desc: 'Expressive & lively' },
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
      'Keep explanations concise and well-structured',
      'Always summarize root cause before showing the fix',
    ],
  },
};

const QUICK_CHIPS = {
  callMe: {
    zh: ['主人', '前辈', '老师', '伙伴', '博士'],
    en: ['Master', 'Senpai', 'Captain', 'Partner', 'Doctor'],
    ja: ['ご主人様', '先輩', '先生', 'ドクター'],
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

const ICON_MOON = `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M16.2 12.1A6.8 6.8 0 0 1 7.9 3.8a7.1 7.1 0 1 0 8.3 8.3z"/></svg>`;
const ICON_SUN = `<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="3.5"/><path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7L14 6M6 14l-1.3 1.3"/></svg>`;
const CHECK_SVG = `<svg viewBox="0 0 20 20" aria-hidden="true"><path class="check-path" d="M4.8 10.4l3.4 3.4 7-7" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function getPersonaSvg(id, size = 20) {
  const icons = {
    ragdoll: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><circle cx="7.2" cy="9.2" r="2.1"/><circle cx="11.2" cy="6.6" r="2.1"/><circle cx="15.4" cy="7.4" r="2.0"/><circle cx="18.2" cy="10.8" r="1.9"/><path d="M12.2 11.4c-3.1 0-5.7 2.4-5.7 5 0 1.8 1.3 2.9 3 2.9 1.1 0 1.8-.4 2.7-.4s1.6.4 2.7.4c1.7 0 3-1.1 3-2.9 0-2.6-2.6-5-5.7-5z"/></svg>`,
    calico: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="M12 3.2l1.8 4.9 4.9 1.8-4.9 1.8-1.8 4.9-1.8-4.9-4.9-1.8 4.9-1.8L12 3.2z"/><path d="M18.2 14.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" opacity="0.88"/></svg>`,
    kuudere: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="M19.2 14.6A7.6 7.6 0 0 1 9.4 4.8a8.2 8.2 0 1 0 9.8 9.8z"/><path d="M16.8 5.2l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" opacity="0.9"/></svg>`,
    tabby: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6"/></svg>`,
    pro: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 8L4.5 12l4 4M15.5 8l4 4-4 4M13.2 6.5l-2.4 11"/></svg>`,
  };
  return icons[id] || icons.ragdoll;
}

const VIEW_IDS = ['stage1', 'stage2', 'stage3', 'stageWallpaper'];
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const state = {
  step: 1,
  view: 'persona', // 'persona' | 'wallpaper'
  activeViewId: 'stage1',
  uiLang: 'zh',
  theme: 'light',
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
let viewTransitionToken = 0;
const previewCache = new Map();
const activeElementAnims = new WeakMap();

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

/* ── APPLE CORE ANIMATION ENGINE (INTERRUPTIBLE WAAPI + REAL DAMPED SPRINGS) ─ */
function runFluidAnim(el, keyframes, options) {
  if (!el || typeof el.animate !== 'function' || prefersReducedMotion()) return null;
  const prev = activeElementAnims.get(el);
  if (prev) {
    try {
      prev.cancel();
    } catch {
      // ignore
    }
  }
  const anim = el.animate(keyframes, { fill: 'none', ...options });
  activeElementAnims.set(el, anim);
  anim.onfinish = () => {
    if (activeElementAnims.get(el) === anim) activeElementAnims.delete(el);
  };
  return anim;
}

function springMoveThumb(thumb, targetX, targetW, { immediate = false } = {}) {
  if (!thumb || targetW <= 0) return;
  const alreadyMounted = thumb.dataset.mounted === '1';

  if (immediate || !alreadyMounted || prefersReducedMotion()) {
    thumb.classList.add('no-transition');
    thumb.style.width = `${targetW}px`;
    thumb.style.transform = `translate3d(${targetX}px, 0, 0)`;
    thumb.classList.add('ready');
    thumb.dataset.mounted = '1';
    // Flush layout once so subsequent changes smoothly transition from this exact position
    void thumb.offsetWidth;
    thumb.classList.remove('no-transition');
    return;
  }

  thumb.classList.remove('no-transition');
  thumb.classList.add('ready');
  thumb.style.width = `${targetW}px`;
  thumb.style.transform = `translate3d(${targetX}px, 0, 0)`;
}

function positionNavPillThumb({ immediate = false } = {}) {
  const bar = document.getElementById('mainNavPill');
  const thumb = document.getElementById('navPillThumb');
  if (!bar || !thumb) return;
  const activeTab = bar.querySelector('.nav-tab.active');
  if (!activeTab) return;
  const w = activeTab.offsetWidth;
  if (w <= 0) return;
  springMoveThumb(thumb, activeTab.offsetLeft, w, { immediate });
}

function syncSegmentedThumb(container, { immediate = false } = {}) {
  if (!container) return;
  let thumb = container.querySelector('.seg-thumb');
  if (!thumb) {
    thumb = document.createElement('span');
    thumb.className = 'seg-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    container.prepend(thumb);
  }
  const activeBtn = container.querySelector('.seg-btn.active');
  if (!activeBtn) return;
  const w = activeBtn.offsetWidth;
  if (w <= 0) return;
  springMoveThumb(thumb, activeBtn.offsetLeft, w, { immediate });
}

function syncAllVisibleThumbs({ immediate = false } = {}) {
  requestAnimationFrame(() => {
    positionNavPillThumb({ immediate });
    for (const seg of document.querySelectorAll('.apple-segmented')) {
      syncSegmentedThumb(seg, { immediate });
    }
  });
}

function syncRangeTrack(input) {
  if (!input) return;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const val = Number(input.value || 0);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  input.style.setProperty('--range-pct', `${pct}%`);
}

function showToast(message, isError = false) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast${isError ? ' error' : ''}`;
  el.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
  container.appendChild(el);

  runFluidAnim(
    el,
    [
      { opacity: 0, transform: 'translate3d(0, -12px, 0) scale(0.94)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
    ],
    { duration: 380, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  );

  setTimeout(() => {
    const out = runFluidAnim(
      el,
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0, transform: 'translate3d(0, -10px, 0) scale(0.96)' },
      ],
      { duration: 240, easing: 'cubic-bezier(0.32, 0, 0.67, 0)', fill: 'forwards' },
    );
    if (out) out.onfinish = () => el.remove();
    else el.remove();
  }, 2500);
}

function revealPanelSmoothly(el) {
  if (!el) return;
  const wasHidden = el.classList.contains('hidden');
  el.classList.remove('hidden');
  if (wasHidden) {
    runFluidAnim(
      el,
      [
        { opacity: 0, transform: 'translate3d(0, 8px, 0) scale(0.992)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      ],
      { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }
}

function hidePanelSmoothly(el) {
  if (!el || el.classList.contains('hidden')) return;
  const anim = runFluidAnim(
    el,
    [
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      { opacity: 0, transform: 'translate3d(0, -4px, 0) scale(0.99)' },
    ],
    { duration: 200, easing: 'cubic-bezier(0.32, 0, 0.67, 0)', fill: 'forwards' },
  );
  if (anim) {
    anim.onfinish = () => {
      el.classList.add('hidden');
      try {
        anim.cancel();
      } catch {
        // ignore
      }
    };
  } else {
    el.classList.add('hidden');
  }
}

/* ── PERSONA FINISH ACCENT COLOR ─────────────────────────────────────────── */
function getPresetObj(id = state.form.preset) {
  return state.serverData?.presets?.find((p) => p.id === id);
}

function getPresetLabel(id = state.form.preset) {
  const preset = getPresetObj(id);
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';
  return preset ? preset.name[labelLang] || preset.name.en : id;
}

function getPresetAccent(preset) {
  if (!preset) return state.theme === 'dark' ? '#ff375f' : '#ff2d55';
  return state.theme === 'dark' ? preset.accentDark || preset.accent : preset.accent;
}

function applyAccentColor() {
  const preset = getPresetObj();
  const accent = getPresetAccent(preset);
  document.documentElement.style.setProperty('--finish-accent', accent);
  document.documentElement.style.setProperty(
    '--finish-soft',
    `color-mix(in srgb, ${accent} ${state.theme === 'dark' ? '18%' : '11%'}, transparent)`,
  );
  document.documentElement.style.setProperty(
    '--finish-border',
    `color-mix(in srgb, ${accent} ${state.theme === 'dark' ? '38%' : '28%'}, transparent)`,
  );
}

/* ── DIRECTIONAL 0MS-OVERLAP CROSSFADE STAGE TRANSITIONS ─────────────────── */
function cleanupAllExitingViews(exceptId = null) {
  for (const id of VIEW_IDS) {
    if (id === exceptId) continue;
    const el = document.getElementById(id);
    if (!el) continue;
    const anim = activeElementAnims.get(el);
    if (anim) {
      try {
        anim.cancel();
      } catch {
        // ignore
      }
      activeElementAnims.delete(el);
    }
    el.classList.remove('is-exiting');
    el.classList.add('hidden');
  }
}

function transitionToView(targetViewId, onBeforeShow) {
  const token = ++viewTransitionToken;
  const prevViewId = state.activeViewId;
  const prevIdx = VIEW_IDS.indexOf(prevViewId);
  const nextIdx = VIEW_IDS.indexOf(targetViewId);
  const dir = nextIdx >= prevIdx ? 1 : -1;

  // Update top navigation active tab immediately so spring pill launches at 0ms!
  document.getElementById('navWallpaperBtn').classList.toggle('active', targetViewId === 'stageWallpaper');
  for (const s of [1, 2, 3]) {
    document.getElementById(`navStep${s}`).classList.toggle('active', targetViewId === `stage${s}`);
  }
  positionNavPillThumb();

  if (prevViewId === targetViewId) {
    if (onBeforeShow) onBeforeShow();
    return;
  }

  state.activeViewId = targetViewId;
  const prevEl = document.getElementById(prevViewId);
  const nextEl = document.getElementById(targetViewId);

  // Clean up any older views that were mid-exit from rapid clicking
  for (const id of VIEW_IDS) {
    if (id !== prevViewId && id !== targetViewId) {
      const other = document.getElementById(id);
      if (other) {
        const a = activeElementAnims.get(other);
        if (a) {
          try {
            a.cancel();
          } catch {
            // ignore
          }
          activeElementAnims.delete(other);
        }
        other.classList.remove('is-exiting');
        other.classList.add('hidden');
      }
    }
  }

  // Show incoming view at 0ms — true Apple continuous crossfade with zero blank gap!
  nextEl.classList.remove('is-exiting', 'hidden');
  if (onBeforeShow) onBeforeShow();

  // Snap internal segmented thumbs immediately BEFORE gliding in so they never fly from 0px
  for (const seg of nextEl.querySelectorAll('.apple-segmented')) {
    syncSegmentedThumb(seg, { immediate: true });
  }

  if (prefersReducedMotion()) {
    cleanupAllExitingViews(targetViewId);
    return;
  }

  // Simultaneous outgoing dissolve (positioned absolute beneath incoming view so it never occludes clicks)
  if (prevEl && !prevEl.classList.contains('hidden')) {
    prevEl.classList.add('is-exiting');
    const finishExit = () => {
      if (state.activeViewId === prevViewId) return;
      prevEl.classList.remove('is-exiting');
      prevEl.classList.add('hidden');
    };
    const exitAnim = runFluidAnim(
      prevEl,
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0, transform: `translate3d(${-20 * dir}px, 0, 0) scale(0.99)` },
      ],
      { duration: 210, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
    );
    if (exitAnim) {
      let cleaned = false;
      const done = () => {
        if (cleaned) return;
        cleaned = true;
        finishExit();
        try {
          exitAnim.cancel();
        } catch {
          // ignore
        }
      };
      exitAnim.onfinish = done;
      setTimeout(done, 260);
    } else {
      finishExit();
    }
  }

  // Simultaneous incoming spring-out glide (instant takeoff, silky zero-cliff settle)
  runFluidAnim(
    nextEl,
    [
      { opacity: 0, transform: `translate3d(${24 * dir}px, 0, 0) scale(0.992)` },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
    ],
    { duration: 460, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  );

  if (token === viewTransitionToken && window.scrollY > 8) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function goToStep(nextStep) {
  state.view = 'persona';
  state.step = Math.max(1, Math.min(3, nextStep));
  transitionToView(`stage${state.step}`, () => {
    updateSummaries();
  });
}

async function openWallpaperView() {
  state.view = 'wallpaper';
  transitionToView('stageWallpaper', () => {
    if (state.wallpaperData) {
      renderWallpaperView();
    }
  });

  if (!state.wallpaperData) {
    await loadWallpaperState();
    for (const seg of document.getElementById('stageWallpaper').querySelectorAll('.apple-segmented')) {
      syncSegmentedThumb(seg, { immediate: true });
    }
  }
}

function applyStudioWallpaperLayer(studioConfig) {
  const layer = document.getElementById('studioWallpaperLayer');
  const navBtn = document.getElementById('navWallpaperBtn');
  if (!layer) return;

  if (!studioConfig || !studioConfig.url) {
    layer.classList.add('hidden');
    layer.style.backgroundImage = '';
    document.body.classList.remove('has-studio-wallpaper');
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
  document.body.classList.add('has-studio-wallpaper');
  if (navBtn) navBtn.classList.add('has-wp');
}

/* ── SUMMARIES & TRANSLATIONS ────────────────────────────────────────────── */
function updateSummaries() {
  const presetName = getPresetLabel();
  const langShort = state.serverData?.languages?.[state.form.lang]?.shortLabel || state.form.lang;
  const levelTitle = t('levelMeta')[state.form.level]?.title || state.form.level;

  document.getElementById('stage1Summary').textContent = t('stage1Summary')(presetName);

  document.getElementById('recapIcon').innerHTML = getPersonaSvg(state.form.preset, 19);
  const nameSuffix = state.form.nekoName ? ` (${state.form.nekoName})` : '';
  const callLabel = state.uiLang === 'zh' ? `称呼「${state.form.callMe}」` : `"${state.form.callMe}"`;
  document.getElementById('recapText').textContent =
    `${presetName}${nameSuffix} · ${langShort} · ${levelTitle} · ${callLabel}`;
}

function applyStaticTranslations() {
  document.documentElement.lang = state.uiLang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langSwitchLabel').textContent = state.uiLang === 'zh' ? 'EN' : '中文';
  document.getElementById('themeIconSlot').innerHTML = state.theme === 'dark' ? ICON_SUN : ICON_MOON;
  document.getElementById('themeSwitchLabel').textContent =
    state.theme === 'dark' ? t('themeToLight') : t('themeToDark');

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

/* ── STAGE 01 : ZERO-REFLOW PERSONA SELECTION ────────────────────────────── */
function renderStage1Hero(animate = false) {
  const preset = getPresetObj();
  if (!preset) return;
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';

  document.getElementById('heroBadge').textContent = preset.badge[labelLang] || preset.badge.en;
  document.getElementById('heroIcon').innerHTML = getPersonaSvg(preset.id, 30);
  document.getElementById('heroTitle').textContent = preset.name[labelLang] || preset.name.en;
  document.getElementById('heroDesc').textContent = preset.tagline[labelLang] || preset.tagline.en;

  const pills = t('traitPills')[preset.id] || [];
  document.getElementById('heroTraits').innerHTML = pills
    .map((label) => `<span class="trait-pill">${escapeHtml(label)}</span>`)
    .join('');

  if (animate) {
    const medallion = document.querySelector('.spotlight-medallion');
    const copy = document.querySelector('.spotlight-copy');
    const traits = document.getElementById('heroTraits');
    runFluidAnim(
      medallion,
      [
        { transform: 'scale(0.92)', opacity: 0.72 },
        { transform: 'scale(1)', opacity: 1 },
      ],
      { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    runFluidAnim(
      copy,
      [
        { opacity: 0.35, transform: 'translate3d(0, 6px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ],
      { duration: 340, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    runFluidAnim(
      traits,
      [
        { opacity: 0.4, transform: 'translate3d(0, 4px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ],
      { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }
}

function syncPresetSelectionInPlace() {
  const list = document.getElementById('presetGrid');
  for (const btn of list.querySelectorAll('.persona-option')) {
    const selected = btn.dataset.preset === state.form.preset;
    btn.classList.toggle('selected', selected);
    btn.setAttribute('aria-checked', String(selected));
  }
}

function renderPresets() {
  const list = document.getElementById('presetGrid');
  const presets = state.serverData?.presets || [];
  const labelLang = state.uiLang === 'zh' ? 'zh' : 'en';

  list.innerHTML = presets
    .map((p) => {
      const selected = p.id === state.form.preset;
      const accent = getPresetAccent(p);
      return `
        <button
          type="button"
          class="persona-option${selected ? ' selected' : ''}"
          role="radio"
          aria-checked="${selected}"
          data-preset="${p.id}"
          style="--item-accent: ${accent};"
        >
          <div class="persona-opt-left">
            <span class="persona-opt-avatar" aria-hidden="true">${getPersonaSvg(p.id, 18)}</span>
            <span class="persona-opt-text">
              <span class="persona-opt-name">
                <span class="persona-finish-dot" aria-hidden="true"></span>
                <span>${escapeHtml(p.name[labelLang] || p.name.en)}</span>
              </span>
              <span class="persona-opt-sub">${escapeHtml(p.badge[labelLang] || p.badge.en)}</span>
            </span>
          </div>
          <span class="apple-check-circle" aria-hidden="true">${CHECK_SVG}</span>
        </button>
      `;
    })
    .join('');

  for (const btn of list.querySelectorAll('.persona-option')) {
    btn.addEventListener('click', () => {
      if (state.form.preset === btn.dataset.preset) return;
      state.form.preset = btn.dataset.preset;
      applyAccentColor();
      syncPresetSelectionInPlace(); // Zero DOM destruction — smooth CSS transitions!
      renderStage1Hero(true);
      updateSummaries();
      fetchPreviewImmediateOrScheduled(true);
    });
  }

  renderStage1Hero(false);
}

/* ── STAGE 02 & 03 SEGMENTED CONTROLS (ZERO REBUILD ON CLICK) ────────────── */
function renderSegmentedControls() {
  // Language
  const langEl = document.getElementById('langSegmented');
  const langs = Object.values(state.serverData?.languages || {});
  langEl.innerHTML =
    `<span class="seg-thumb" aria-hidden="true"></span>` +
    langs
      .map(
        (l) => `
      <button type="button" class="seg-btn${state.form.lang === l.id ? ' active' : ''}" role="radio" aria-checked="${state.form.lang === l.id}" data-lang="${l.id}">
        ${escapeHtml(l.id === 'en' ? 'English' : l.shortLabel)}
      </button>
    `,
      )
      .join('');

  for (const btn of langEl.querySelectorAll('.seg-btn')) {
    btn.addEventListener('click', () => {
      const prevDefault = state.serverData.languages[state.form.lang]?.defaultCallMe;
      const nextLang = btn.dataset.lang;
      if (state.form.lang === nextLang) return;
      state.form.lang = nextLang;
      if (!state.form.callMe || state.form.callMe === prevDefault) {
        state.form.callMe = state.serverData.languages[nextLang]?.defaultCallMe || '';
        document.getElementById('callMeInput').value = state.form.callMe;
      }
      for (const b of langEl.querySelectorAll('.seg-btn')) {
        const active = b.dataset.lang === nextLang;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      }
      syncSegmentedThumb(langEl);
      renderQuickChips();
      updateSummaries();
      fetchPreviewImmediateOrScheduled(true);
    });
  }
  syncSegmentedThumb(langEl, { immediate: true });

  // Intensity 3-tier tiles
  const levelEl = document.getElementById('levelSegmented');
  const meta = t('levelMeta');
  levelEl.innerHTML = ['light', 'medium', 'full']
    .map(
      (lv) => `
      <button type="button" class="intensity-card${state.form.level === lv ? ' active' : ''}" role="radio" aria-checked="${state.form.level === lv}" data-level="${lv}">
        <strong>${escapeHtml(meta[lv].title)}</strong>
        <span>${escapeHtml(meta[lv].desc)}</span>
      </button>
    `,
    )
    .join('');

  for (const btn of levelEl.querySelectorAll('.intensity-card')) {
    btn.addEventListener('click', () => {
      if (state.form.level === btn.dataset.level) return;
      state.form.level = btn.dataset.level;
      for (const b of levelEl.querySelectorAll('.intensity-card')) {
        const active = b.dataset.level === state.form.level;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      }
      updateSummaries();
      fetchPreviewImmediateOrScheduled(true);
    });
  }

  // Scope
  const scopeEl = document.getElementById('scopeSegmented');
  const scopes = [
    { id: 'global', label: t('scopeGlobal') },
    { id: 'project', label: t('scopeProject') },
    { id: 'both', label: t('scopeBoth') },
  ];
  scopeEl.innerHTML =
    `<span class="seg-thumb" aria-hidden="true"></span>` +
    scopes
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
      if (state.form.scope === btn.dataset.scope) return;
      state.form.scope = btn.dataset.scope;
      const cwdGroup = document.getElementById('cwdGroup');
      if (state.form.scope === 'global') hidePanelSmoothly(cwdGroup);
      else revealPanelSmoothly(cwdGroup);

      for (const b of scopeEl.querySelectorAll('.seg-btn')) {
        const active = b.dataset.scope === state.form.scope;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      }
      syncSegmentedThumb(scopeEl);
      syncAgentPathsInPlace();
      updateApplyButton();
    });
  }
  document.getElementById('cwdGroup').classList.toggle('hidden', state.form.scope === 'global');
  syncSegmentedThumb(scopeEl, { immediate: true });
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
    updateSummaries();
    fetchPreviewImmediateOrScheduled(true);
  });

  fillChips('nekoNameChips', QUICK_CHIPS.nekoName[promptLang] || QUICK_CHIPS.nekoName.zh, (v) => {
    state.form.nekoName = v;
    document.getElementById('nekoNameInput').value = v;
    updateAdvancedBadge();
    updateSummaries();
    fetchPreviewImmediateOrScheduled(true);
  });

  fillChips(
    'catchphraseChips',
    QUICK_CHIPS.catchphrase[promptLang] || QUICK_CHIPS.catchphrase.zh,
    (v) => {
      state.form.catchphrase = v;
      document.getElementById('catchphraseInput').value = v;
      updateAdvancedBadge();
      fetchPreviewImmediateOrScheduled(true);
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

/* ── STAGE 03 : ZERO-REFLOW CLIENT CARDS ─────────────────────────────────── */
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
      <button type="button" class="pill-toggle${state.surfaceFilter === tab.id ? ' active' : ''}" role="tab" aria-selected="${state.surfaceFilter === tab.id}" data-surface="${tab.id}">
        ${escapeHtml(tab.label)}
      </button>
    `,
    )
    .join('');

  for (const btn of bar.querySelectorAll('.pill-toggle')) {
    btn.addEventListener('click', () => {
      if (state.surfaceFilter === btn.dataset.surface) return;
      state.surfaceFilter = btn.dataset.surface;
      for (const b of bar.querySelectorAll('.pill-toggle')) {
        const active = b.dataset.surface === state.surfaceFilter;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      }
      renderOtherAgentsOnly();
    });
  }
}

function buildClientCardHtml(a) {
  const selected = state.selectedAgents.has(a.id);
  const surfaces = a.surfaces || [];
  const surfaceTags = surfaces
    .map(
      (s) =>
        `<span class="surface-pill">${escapeHtml(s === 'desktop' ? t('surfaceDesktop') : t('surfaceCli'))}</span>`,
    )
    .join('');

  const installedMeta = a.scopes.global?.installed
    ? a.scopes.global.metadata
    : a.scopes.project?.installed
      ? a.scopes.project.metadata
      : null;

  const activePresetLabel = installedMeta ? getPresetLabel(installedMeta.preset) : '';
  const activeTag = installedMeta
    ? `<span class="active-status-pill">${escapeHtml(t('nodeActive')(activePresetLabel))}</span>`
    : '';

  const removeBtn = installedMeta
    ? `<button type="button" class="node-remove-btn" data-remove-agent="${a.id}">${escapeHtml(t('nodeRemove'))}</button>`
    : '';

  const pathText = getAgentDisplayPath(a, state.form.scope);

  return `
    <div class="client-card${selected ? ' selected' : ''}" role="checkbox" aria-checked="${selected}" tabindex="0" data-agent-id="${a.id}">
      <div class="client-main">
        <span class="apple-check-circle" aria-hidden="true">${CHECK_SVG}</span>
        <div class="client-copy">
          <div class="client-title-row">
            <span class="client-name">${escapeHtml(a.name)}</span>
            ${surfaceTags}
            ${activeTag}
          </div>
          <div class="client-path" title="${escapeHtml(pathText)}">${escapeHtml(pathText)}</div>
        </div>
      </div>
      ${removeBtn}
    </div>
  `;
}

function getAgentTiers() {
  const allAgents = state.serverData?.agents || [];
  const detectedAgents = allAgents.filter(
    (a) => a.detected || a.scopes.global?.installed || a.scopes.project?.installed,
  );
  const otherAgents = allAgents.filter((a) => !detectedAgents.includes(a));
  return {
    allAgents,
    detectedAgents,
    primaryList: detectedAgents.length > 0 ? detectedAgents : allAgents,
    secondaryList: detectedAgents.length > 0 ? otherAgents : [],
  };
}

function updateMoreAgentsBadge() {
  const { secondaryList } = getAgentTiers();
  const badge = document.getElementById('moreAgentsBadge');
  if (!badge) return;
  const selectedInMore = secondaryList.filter((a) => state.selectedAgents.has(a.id)).length;
  badge.textContent = selectedInMore > 0 ? `+${selectedInMore}` : String(secondaryList.length);
  badge.classList.toggle('has-custom', selectedInMore > 0);
}

function syncAgentSelectionInPlace() {
  for (const card of document.querySelectorAll('#detectedAgentGrid .client-card, #otherAgentGrid .client-card')) {
    const selected = state.selectedAgents.has(card.dataset.agentId);
    card.classList.toggle('selected', selected);
    card.setAttribute('aria-checked', String(selected));
  }
  updateMoreAgentsBadge();
  updateApplyButton();
}

function syncAgentPathsInPlace() {
  const byId = new Map((state.serverData?.agents || []).map((a) => [a.id, a]));
  for (const card of document.querySelectorAll('#detectedAgentGrid .client-card, #otherAgentGrid .client-card')) {
    const agent = byId.get(card.dataset.agentId);
    if (!agent) continue;
    const pathEl = card.querySelector('.client-path');
    if (pathEl) {
      const nextPath = getAgentDisplayPath(agent, state.form.scope);
      pathEl.textContent = nextPath;
      pathEl.title = nextPath;
    }
  }
}

function bindClientCardEvents(container) {
  for (const card of container.querySelectorAll('.client-card')) {
    const toggle = () => {
      const id = card.dataset.agentId;
      if (state.selectedAgents.has(id)) state.selectedAgents.delete(id);
      else state.selectedAgents.add(id);
      syncAgentSelectionInPlace(); // Zero DOM destruction — silky SVG checkmark draw!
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

function renderOtherAgentsOnly() {
  const { secondaryList } = getAgentTiers();
  const filteredOther =
    state.surfaceFilter === 'all'
      ? secondaryList
      : secondaryList.filter((a) => (a.surfaces || []).includes(state.surfaceFilter));

  const otherGrid = document.getElementById('otherAgentGrid');
  otherGrid.innerHTML = filteredOther.map(buildClientCardHtml).join('');
  bindClientCardEvents(otherGrid);
  runFluidAnim(otherGrid, [{ opacity: 0.45 }, { opacity: 1 }], {
    duration: 240,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  });
}

function renderAgents() {
  const { detectedAgents, primaryList, secondaryList } = getAgentTiers();

  document.getElementById('detectedHeading').textContent =
    detectedAgents.length > 0
      ? t('detectedHeading')(detectedAgents.length)
      : t('detectedEmptyHeading');

  const detectedGrid = document.getElementById('detectedAgentGrid');
  detectedGrid.innerHTML = primaryList.map(buildClientCardHtml).join('');
  bindClientCardEvents(detectedGrid);

  const moreDrawer = document.getElementById('moreAgentsDrawer');
  if (secondaryList.length === 0) {
    moreDrawer.classList.add('hidden');
  } else {
    moreDrawer.classList.remove('hidden');
    document.getElementById('moreAgentsTitle').textContent = t('moreAgentsTitle')(secondaryList.length);
    updateMoreAgentsBadge();
    renderOtherAgentsOnly();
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

/* ── LIVE DIALOGUE & PROMPT PREVIEW (WITH INSTANT CACHE) ─────────────────── */
function renderDialogueScenario(animate = false) {
  if (!state.latestSample) return;
  const active =
    state.commsScenario === 'casual' && state.latestSample.casual
      ? state.latestSample.casual
      : state.latestSample;

  document.getElementById('previewUserAsk').textContent = active.userAsk;
  document.getElementById('previewNekoReply').innerHTML = formatDialogueHtml(active.nekoReply);
  document.getElementById('scenCodingBtn').classList.toggle('active', state.commsScenario === 'coding');
  document.getElementById('scenCasualBtn').classList.toggle('active', state.commsScenario === 'casual');

  const quoteEl = document.getElementById('heroSampleQuote');
  const nextQuoteHtml = formatDialogueHtml(state.latestSample.nekoReply);
  if (quoteEl.innerHTML !== nextQuoteHtml) {
    quoteEl.innerHTML = nextQuoteHtml;
    if (animate && state.activeViewId === 'stage1') {
      runFluidAnim(
        quoteEl,
        [
          { opacity: 0.4, transform: 'translate3d(0, 4px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }
  }

  if (animate && state.activeViewId === 'stage2') {
    const userRow = document.querySelector('#imessageThread .from-user');
    const nekoRow = document.querySelector('#imessageThread .from-neko');
    runFluidAnim(
      userRow,
      [
        { opacity: 0, transform: 'translate3d(8px, 6px, 0) scale(0.97)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      ],
      { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    runFluidAnim(
      nekoRow,
      [
        { opacity: 0, transform: 'translate3d(-8px, 6px, 0) scale(0.97)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      ],
      { duration: 380, delay: 45, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }
}

function switchInspectorTab(tab) {
  if (state.inspectorTab === tab) return;
  state.inspectorTab = tab;
  const isComms = tab === 'comms';
  document.getElementById('tabComms').classList.toggle('active', isComms);
  document.getElementById('tabComms').setAttribute('aria-selected', String(isComms));
  document.getElementById('tabPayload').classList.toggle('active', !isComms);
  document.getElementById('tabPayload').setAttribute('aria-selected', String(!isComms));
  syncSegmentedThumb(document.getElementById('monitorTabs'));

  const showPane = document.getElementById(isComms ? 'paneComms' : 'panePayload');
  const hidePane = document.getElementById(isComms ? 'panePayload' : 'paneComms');
  hidePane.classList.add('hidden');
  showPane.classList.remove('hidden');
  runFluidAnim(
    showPane,
    [
      { opacity: 0, transform: 'translate3d(0, 5px, 0)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
    ],
    { duration: 280, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  );
}

function applyPreviewData(data, animate = false) {
  state.latestPrompt = data.prompt;
  state.latestSample = data.sample;

  const presetName = getPresetLabel(data.config.preset);
  const langLabel = state.serverData.languages[data.config.lang]?.shortLabel || data.config.lang;
  const levelLabel = t('levelMeta')[data.config.level]?.title || data.config.level;

  document.getElementById('previewAvatar').innerHTML = getPersonaSvg(data.config.preset, 17);
  document.getElementById('previewTitle').textContent =
    presetName + (data.config.nekoName ? ` · ${data.config.nekoName}` : '');
  document.getElementById('previewMeta').textContent = `${langLabel} · ${levelLabel} · ${data.config.callMe}`;
  document.getElementById('bubbleNekoLabel').textContent = data.config.nekoName || presetName;
  document.getElementById('promptCode').textContent = data.prompt;

  const approxTokens = Math.max(1, Math.round(data.prompt.length / 2.2));
  document.getElementById('payloadStats').textContent = t('payloadStats')(data.prompt.length, approxTokens);

  renderDialogueScenario(animate);
}

function previewCacheKey(form) {
  return JSON.stringify([
    form.preset,
    form.lang,
    form.level,
    form.callMe,
    form.nekoName,
    form.catchphrase,
    form.allowActions,
    form.allowKaomoji,
    form.customNotes,
  ]);
}

function fetchPreviewImmediateOrScheduled(animate = false) {
  updateGeneratedCliCmd();
  const key = previewCacheKey(state.form);
  if (previewCache.has(key)) {
    applyPreviewData(previewCache.get(key), animate);
    return;
  }
  if (previewTimer) clearTimeout(previewTimer);
  fetchPreview(animate);
}

function schedulePreview() {
  updateGeneratedCliCmd();
  if (previewTimer) clearTimeout(previewTimer);
  previewTimer = setTimeout(() => fetchPreview(false), 60);
}

async function fetchPreview(animate = false) {
  try {
    const key = previewCacheKey(state.form);
    const res = await fetch('/api/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.form),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);

    previewCache.set(key, data);
    if (previewCache.size > 40) {
      const oldest = previewCache.keys().next().value;
      previewCache.delete(oldest);
    }
    if (previewCacheKey(state.form) === key) {
      applyPreviewData(data, animate);
    }
  } catch (err) {
    showToast(err.message || 'Preview error', true);
  }
}

/* ── APPLY & REVERT RECEIPTS ─────────────────────────────────────────────── */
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
        <span class="active-status-pill">${escapeHtml(tag)}</span>
      </div>
    `;
  });

  list.innerHTML =
    rows.length > 0
      ? rows.join('')
      : `<div class="receipt-row">${escapeHtml(t('receiptNoChange'))}</div>`;

  revealPanelSmoothly(card);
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
        return localStorage.getItem('neko_studio_apple_theme');
      } catch {
        return null;
      }
    })();
    state.theme = savedTheme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);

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
  updateSummaries();
  applyStudioWallpaperLayer(data.studioWallpaper || null);
  syncAllVisibleThumbs({ immediate: true });
  await fetchPreview(false);
  warmPresetPreviewCache();
}

function warmPresetPreviewCache() {
  const presets = state.serverData?.presets || [];
  setTimeout(() => {
    for (const p of presets) {
      if (p.id === state.form.preset) continue;
      const candidate = { ...state.form, preset: p.id };
      const key = previewCacheKey(candidate);
      if (previewCache.has(key)) continue;
      fetch('/api/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(candidate),
      })
        .then((r) => r.json())
        .then((d) => {
          if (d?.ok) previewCache.set(key, d);
        })
        .catch(() => {});
    }
  }, 300);
}

/* ── WALLPAPER STUDIO CONTROLLER (ZERO REFLOW) ───────────────────────────── */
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

  const opacitySlider = document.getElementById('wpOpacityRange');
  const blurSlider = document.getElementById('wpBlurRange');
  opacitySlider.value = String(Math.round(state.wpForm.opacity * 100));
  document.getElementById('wpOpacityVal').textContent = `${Math.round(state.wpForm.opacity * 100)}%`;
  blurSlider.value = String(state.wpForm.blur);
  document.getElementById('wpBlurVal').textContent = `${state.wpForm.blur}px`;
  syncRangeTrack(opacitySlider);
  syncRangeTrack(blurSlider);

  renderWallpaperView();
}

function renderWallpaperFitSegmented() {
  const el = document.getElementById('wpFitSegmented');
  const modes = [
    { id: 'cover', label: t('wpFitCover') },
    { id: 'character-right', label: t('wpFitRight') },
    { id: 'contain', label: t('wpFitContain') },
  ];
  el.innerHTML =
    `<span class="seg-thumb" aria-hidden="true"></span>` +
    modes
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
      if (state.wpForm.fit === btn.dataset.wpFit) return;
      state.wpForm.fit = btn.dataset.wpFit;
      for (const b of el.querySelectorAll('.seg-btn')) {
        const active = b.dataset.wpFit === state.wpForm.fit;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      }
      syncSegmentedThumb(el);
      updateWallpaperLivePreview();
    });
  }
  syncSegmentedThumb(el, { immediate: true });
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

function syncWpGallerySelectionInPlace() {
  for (const item of document.querySelectorAll('#wpGalleryStrip .wp-thumb')) {
    item.classList.toggle('selected', item.dataset.wpId === state.wpForm.wallpaperId);
  }
}

function renderWallpaperGallery() {
  const strip = document.getElementById('wpGalleryStrip');
  const list = state.wallpaperData?.wallpapers || [];
  document.getElementById('wpGalleryCount').textContent = t('wpGalleryCount')(list.length);

  if (list.length === 0) {
    strip.innerHTML = `<span class="wp-gallery-empty">${escapeHtml(t('wpGalleryEmpty'))}</span>`;
    return;
  }

  strip.innerHTML = list
    .map(
      (w) => `
      <div class="wp-thumb${w.id === state.wpForm.wallpaperId ? ' selected' : ''}" data-wp-id="${w.id}" title="${escapeHtml(w.label)}">
        <img src="${w.url}" alt="${escapeHtml(w.label)}" />
        <button type="button" class="wp-thumb-del" data-wp-del="${w.id}" title="Delete" aria-label="Delete">✕</button>
      </div>
    `,
    )
    .join('');

  for (const item of strip.querySelectorAll('.wp-thumb')) {
    item.addEventListener('click', (e) => {
      if (e.target.closest('.wp-thumb-del')) return;
      if (state.wpForm.wallpaperId === item.dataset.wpId) return;
      state.wpForm.wallpaperId = item.dataset.wpId;
      syncWpGallerySelectionInPlace(); // Zero image reload/flicker!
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
    ? `<span class="active-status-pill">${escapeHtml(t('wpActiveBadge'))}</span>`
    : '';
  return `
    <div class="wp-target-item${selected ? ' selected' : ''}" role="checkbox" aria-checked="${selected}" tabindex="0" data-wp-target="${tg.id}">
      <span class="apple-check-circle" aria-hidden="true">${CHECK_SVG}</span>
      <div class="wp-target-meta">
        <div class="wp-target-name">
          <span>${escapeHtml(tg.name)}</span>
          <span class="wp-mode-pill${tg.mode === 'extension' ? ' ext' : ''}">${escapeHtml(modeText)}</span>
          ${activeTag}
        </div>
        <div class="wp-target-sub">${escapeHtml(tg.displayPath || '')}</div>
      </div>
    </div>
  `;
}

function updateWpMoreBadge() {
  const targets = state.wallpaperData?.targets || [];
  const primary = targets.filter((tg) => tg.detected || tg.active);
  const secondary = targets.filter((tg) => !primary.includes(tg));
  const badge = document.getElementById('wpMoreTargetsBadge');
  if (!badge) return;
  const selectedMore = secondary.filter((tg) => state.selectedWpTargets.has(tg.id)).length;
  badge.textContent = selectedMore > 0 ? `+${selectedMore}` : String(secondary.length);
  badge.classList.toggle('has-custom', selectedMore > 0);
}

function syncWpTargetSelectionInPlace() {
  for (const row of document.querySelectorAll('#wpTargetList .wp-target-item, #wpOtherTargetList .wp-target-item')) {
    const selected = state.selectedWpTargets.has(row.dataset.wpTarget);
    row.classList.toggle('selected', selected);
    row.setAttribute('aria-checked', String(selected));
  }
  updateWpMoreBadge();
  updateWallpaperApplyBtn();
}

function bindWpTargetEvents(container) {
  for (const row of container.querySelectorAll('.wp-target-item')) {
    const toggle = () => {
      const id = row.dataset.wpTarget;
      if (state.selectedWpTargets.has(id)) state.selectedWpTargets.delete(id);
      else state.selectedWpTargets.add(id);
      syncWpTargetSelectionInPlace(); // Zero DOM destruction — smooth SVG check!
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
    updateWpMoreBadge();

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
  const labels = t('actionLabels');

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

  const rows = (outcome.results || []).map((r) => {
    const tag = labels[r.action] || String(r.action || '').toUpperCase();
    return `
      <div class="receipt-row">
        <div>
          <strong>${escapeHtml(r.name)}</strong>
          <span class="receipt-path"> · ${escapeHtml(r.displayPath || '')}</span>
        </div>
        <span class="active-status-pill">${escapeHtml(tag)}</span>
      </div>
    `;
  });

  list.innerHTML =
    rows.length > 0
      ? rows.join('')
      : `<div class="receipt-row">${escapeHtml(t('receiptNoChange'))}</div>`;
  revealPanelSmoothly(card);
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

/* ── APPEARANCE SWITCH WITH INTERRUPTIBLE VIEW TRANSITION API ────────────── */
let activeThemeTransition = null;

function toggleAppearanceSmoothly() {
  const applyChange = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem('neko_studio_apple_theme', state.theme);
    } catch {
      // ignore
    }
    applyAccentColor();
    applyStaticTranslations();
    for (const btn of document.querySelectorAll('#presetGrid .persona-option')) {
      const p = getPresetObj(btn.dataset.preset);
      if (p) btn.style.setProperty('--item-accent', getPresetAccent(p));
    }
  };

  if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
    if (activeThemeTransition) {
      try {
        activeThemeTransition.skipTransition();
      } catch {
        // ignore
      }
    }
    const vt = document.startViewTransition(applyChange);
    activeThemeTransition = vt;
    vt.finished.finally(() => {
      if (activeThemeTransition === vt) activeThemeTransition = null;
    });
  } else {
    applyChange();
  }
}

/* ── EVENT WIRING & KEYBOARD ACCESSIBILITY ───────────────────────────────── */
function bindEvents() {
  document.getElementById('brandHomeBtn').addEventListener('click', (e) => {
    e.preventDefault();
    goToStep(1);
  });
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
    openWallpaperView().catch((err) => showToast(err.message, true));
  });
  document.getElementById('wpBackBtn').addEventListener('click', () => goToStep(state.step));

  // Wallpaper upload & drag-drop
  const wpFileInput = document.getElementById('wpFileInput');
  const wpDropZone = document.getElementById('wpDropZone');
  document.getElementById('wpUploadBtn').addEventListener('click', () => wpFileInput.click());
  wpDropZone.addEventListener('click', () => wpFileInput.click());
  wpDropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      wpFileInput.click();
    }
  });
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

  // Apple Range Sliders with dynamic filled progress
  const wpOpacityRange = document.getElementById('wpOpacityRange');
  const wpBlurRange = document.getElementById('wpBlurRange');
  syncRangeTrack(wpOpacityRange);
  syncRangeTrack(wpBlurRange);

  wpOpacityRange.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    state.wpForm.opacity = Number((pct / 100).toFixed(2));
    document.getElementById('wpOpacityVal').textContent = `${pct}%`;
    syncRangeTrack(e.target);
    updateWallpaperLivePreview();
  });

  wpBlurRange.addEventListener('input', (e) => {
    const px = Number(e.target.value);
    state.wpForm.blur = px;
    document.getElementById('wpBlurVal').textContent = `${px}px`;
    syncRangeTrack(e.target);
    updateWallpaperLivePreview();
  });

  document.getElementById('wpDryRunToggle').addEventListener('change', (e) => {
    state.wpForm.dryRun = e.target.checked;
    updateWallpaperApplyBtn();
  });

  document.getElementById('wpMoreTargetsBtn').addEventListener('click', () => {
    state.wpMoreTargetsOpen = !state.wpMoreTargetsOpen;
    document.getElementById('wpMoreTargetsDrawer').classList.toggle('open', state.wpMoreTargetsOpen);
    document.getElementById('wpMoreTargetsBtn').setAttribute('aria-expanded', String(state.wpMoreTargetsOpen));
  });

  document.getElementById('wpCopyExtBtn').addEventListener('click', () => {
    copyText('shalldie.background', t('wpCopiedExt'));
  });
  document.getElementById('wpApplyBtn').addEventListener('click', runApplyWallpaper);
  document.getElementById('wpRevertBtn').addEventListener('click', runRevertWallpaper);
  document.getElementById('wpCloseReceiptBtn').addEventListener('click', () => {
    hidePanelSmoothly(document.getElementById('wpReceiptCard'));
  });

  // Language & Theme Switchers
  document.getElementById('langSwitchBtn').addEventListener('click', () => {
    state.uiLang = state.uiLang === 'zh' ? 'en' : 'zh';
    applyStaticTranslations();
    renderPresets();
    renderSegmentedControls();
    renderQuickChips();
    renderSurfaceFilters();
    renderAgents();
    updateApplyButton();
    updateSummaries();
    if (state.wallpaperData) renderWallpaperView();
    fetchPreviewImmediateOrScheduled(false);
    syncAllVisibleThumbs();
  });

  document.getElementById('themeSwitchBtn').addEventListener('click', toggleAppearanceSmoothly);

  // Smooth macOS Disclosures
  document.getElementById('advancedDrawerBtn').addEventListener('click', () => {
    state.advancedOpen = !state.advancedOpen;
    document.getElementById('advancedDrawer').classList.toggle('open', state.advancedOpen);
    document.getElementById('advancedDrawerBtn').setAttribute('aria-expanded', String(state.advancedOpen));
  });

  document.getElementById('moreAgentsBtn').addEventListener('click', () => {
    state.moreAgentsOpen = !state.moreAgentsOpen;
    document.getElementById('moreAgentsDrawer').classList.toggle('open', state.moreAgentsOpen);
    document.getElementById('moreAgentsBtn').setAttribute('aria-expanded', String(state.moreAgentsOpen));
  });

  // Preview window tabs & scenarios
  document.getElementById('tabComms').addEventListener('click', () => switchInspectorTab('comms'));
  document.getElementById('tabPayload').addEventListener('click', () => switchInspectorTab('payload'));
  document.getElementById('scenCodingBtn').addEventListener('click', () => {
    if (state.commsScenario === 'coding') return;
    state.commsScenario = 'coding';
    renderDialogueScenario(true);
  });
  document.getElementById('scenCasualBtn').addEventListener('click', () => {
    if (state.commsScenario === 'casual') return;
    state.commsScenario = 'casual';
    renderDialogueScenario(true);
  });

  // Form inputs
  document.getElementById('callMeInput').addEventListener('input', (e) => {
    state.form.callMe = e.target.value;
    updateSummaries();
    schedulePreview();
  });

  document.getElementById('nekoNameInput').addEventListener('input', (e) => {
    state.form.nekoName = e.target.value;
    updateAdvancedBadge();
    updateSummaries();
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
    fetchPreviewImmediateOrScheduled(true);
  });

  document.getElementById('allowKaomojiToggle').addEventListener('change', (e) => {
    state.form.allowKaomoji = e.target.checked;
    updateAdvancedBadge();
    fetchPreviewImmediateOrScheduled(true);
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
      showToast(t('rescanned'));
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('selectDetectedBtn').addEventListener('click', () => {
    const detected = (state.serverData?.agents || []).filter((a) => a.detected).map((a) => a.id);
    state.selectedAgents = new Set(detected);
    syncAgentSelectionInPlace();
  });

  document.getElementById('selectDesktopBtn').addEventListener('click', () => {
    const desktop = (state.serverData?.agents || [])
      .filter((a) => (a.surfaces || []).includes('desktop'))
      .map((a) => a.id);
    state.selectedAgents = new Set(desktop);
    syncAgentSelectionInPlace();
  });

  document.getElementById('selectCliBtn').addEventListener('click', () => {
    const cli = (state.serverData?.agents || [])
      .filter((a) => (a.surfaces || []).includes('cli'))
      .map((a) => a.id);
    state.selectedAgents = new Set(cli);
    syncAgentSelectionInPlace();
  });

  document.getElementById('selectAllBtn').addEventListener('click', () => {
    state.selectedAgents = new Set((state.serverData?.agents || []).map((a) => a.id));
    syncAgentSelectionInPlace();
  });

  document.getElementById('clearSelectBtn').addEventListener('click', () => {
    state.selectedAgents.clear();
    syncAgentSelectionInPlace();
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
    hidePanelSmoothly(document.getElementById('receiptCard'));
  });

  // Responsive thumb recalculation & Keyboard shortcuts (Alt+1..4, Esc)
  window.addEventListener('resize', () => syncAllVisibleThumbs({ immediate: true }));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hidePanelSmoothly(document.getElementById('receiptCard'));
      hidePanelSmoothly(document.getElementById('wpReceiptCard'));
    } else if (e.altKey && !e.ctrlKey && !e.metaKey) {
      if (e.key === '1') goToStep(1);
      else if (e.key === '2') goToStep(2);
      else if (e.key === '3') goToStep(3);
      else if (e.key === '4') openWallpaperView().catch((err) => showToast(err.message, true));
    }
  });
}

bindEvents();
loadState().catch((err) => {
  showToast(err.message || 'Failed to load studio state', true);
});
