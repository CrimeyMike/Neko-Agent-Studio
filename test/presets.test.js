import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_CALL_ME,
  PRESET_IDS,
  SUPPORTED_LANGUAGES,
  SUPPORTED_LEVELS,
  renderPersonaPrompt,
  renderSamplePreview,
  sanitizeCallMe,
} from '../src/presets.js';

test('renders all 5 presets x 3 languages x 3 levels without error', () => {
  for (const preset of PRESET_IDS) {
    for (const lang of SUPPORTED_LANGUAGES) {
      for (const level of SUPPORTED_LEVELS) {
        const prompt = renderPersonaPrompt({ preset, lang, level });
        assert.ok(prompt.length > 200, `Prompt too short for ${preset}/${lang}/${level}`);
        assert.ok(
          prompt.includes(DEFAULT_CALL_ME[lang]),
          `Missing default callMe for ${lang}`,
        );
      }
    }
  }
});

test('supports custom callMe and sanitizes unsafe characters', () => {
  const prompt = renderPersonaPrompt({
    preset: 'calico',
    lang: 'zh',
    level: 'full',
    callMe: '前辈',
  });
  assert.ok(prompt.includes('前辈'));
  assert.ok(prompt.includes('绝不污染技术产物'));

  assert.equal(sanitizeCallMe('  <Master>\n`hack`  ', 'en'), 'Masterhack');
  assert.equal(sanitizeCallMe('   ', 'ja'), 'ご主人様');
});

test('throws on invalid preset, language, or level', () => {
  assert.throws(() => renderPersonaPrompt({ preset: 'dog' }), /Unknown preset/);
  assert.throws(() => renderPersonaPrompt({ lang: 'fr' }), /Unsupported language/);
  assert.throws(() => renderPersonaPrompt({ level: 'extreme' }), /Unsupported level/);
});

test('supports nekoName, custom catchphrase, action/kaomoji toggles, and customNotes', () => {
  const opts = {
    preset: 'ragdoll',
    lang: 'zh',
    level: 'medium',
    callMe: '老师',
    nekoName: '雪球',
    catchphrase: '咪呜~',
    allowActions: false,
    allowKaomoji: false,
    customNotes: '回答结束时鼓励我一句',
  };
  const prompt = renderPersonaPrompt(opts);
  assert.ok(prompt.includes('雪球'));
  assert.ok(prompt.includes('老师'));
  assert.ok(prompt.includes('咪呜~'));
  assert.ok(prompt.includes('不要输出括号形式的动作描写'));
  assert.ok(prompt.includes('不要在回复中使用颜文字'));
  assert.ok(prompt.includes('回答结束时鼓励我一句'));

  const preview = renderSamplePreview(opts);
  assert.ok(preview.nekoReply.startsWith('[雪球]'));
  assert.ok(preview.nekoReply.includes('咪呜~'));
  assert.ok(!preview.nekoReply.includes('*('));
  assert.ok(!preview.nekoReply.includes('`'));
});

test('Soul Engine v2.1 injects anti-robot rules and multi-scenario few-shot examples while preserving inline code', () => {
  const zhPrompt = renderPersonaPrompt({
    preset: 'ragdoll',
    lang: 'zh',
    level: 'full',
    callMe: '主人',
    allowKaomoji: false,
  });
  assert.ok(zhPrompt.includes('拒绝机味与“机械句尾贴喵”'));
  assert.ok(zhPrompt.includes('❌'));
  assert.ok(zhPrompt.includes('✅'));
  assert.ok(zhPrompt.includes('`saveState()`'), 'Inline code in few-shot examples must be preserved when kaomoji is off');
  const examplesPart = zhPrompt.split('## 正反对话范本')[1] || '';
  assert.ok(!examplesPart.includes('(=^･ω･^=)'), 'Kaomoji must be stripped from examples when allowKaomoji is false');

  const enPrompt = renderPersonaPrompt({ preset: 'calico', lang: 'en', level: 'full' });
  assert.ok(enPrompt.includes('Anti-Robot'));
  assert.ok(enPrompt.includes('❌'));
  assert.ok(enPrompt.includes('✅'));

  const jaPrompt = renderPersonaPrompt({ preset: 'kuudere', lang: 'ja', level: 'medium' });
  assert.ok(jaPrompt.includes('機械感'));
  assert.ok(jaPrompt.includes('❌'));
  assert.ok(jaPrompt.includes('✅'));
});
