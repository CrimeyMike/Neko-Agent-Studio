export {
  AGENT_DEFINITIONS,
  AGENT_IDS,
  AGENT_MAP,
  CLI_AGENT_IDS,
  DESKTOP_AGENT_IDS,
  detectAgents,
  expandScopes,
  resolveAgentTargets,
  resolveAppDataDir,
} from './agents.js';

export {
  DEFAULT_CALL_ME,
  LANGUAGES,
  LEVELS,
  PACKAGE_VERSION,
  PRESETS,
  PRESET_IDS,
  SUPPORTED_LANGUAGES,
  SUPPORTED_LEVELS,
  normalizePersonaOptions,
  renderPersonaPrompt,
  renderSamplePreview,
  sanitizeCallMe,
} from './presets.js';

export {
  END_MARKER,
  START_MARKER_PREFIX,
  buildManagedBlock,
  computeInstalledContent,
  inspectStatus,
  installNeko,
  parseManagedBlock,
  stripManagedBlock,
  uninstallNeko,
} from './injector.js';

export {
  createStudioServer,
  openInBrowser,
  startStudioServer,
} from './server.js';

export {
  MAX_WALLPAPER_BYTES,
  WALLPAPER_FIT_MODES,
  WALLPAPER_TARGETS,
  WALLPAPER_TARGET_MAP,
  applyWallpaper,
  deleteWallpaper,
  listWallpaperState,
  resolveWallpaperFile,
  revertWallpaper,
  saveUploadedWallpaper,
  stripJsonCommentsAndTrailingCommas,
} from './wallpaper.js';

export { parseArgs, runCli } from './cli.js';
