# Contributing to `neko-agent`

Thank you for helping make AI coding agents cuter and more fun to work with! 🐾

## Local Development

`neko-agent` has **zero runtime or dev dependencies** and only requires Node.js `>= 18`.

```bash
# Run syntax checks
npm run check

# Run the full unit + end-to-end CLI test suite
npm test

# Try the CLI locally
node bin/neko-agent.js --help
node bin/neko-agent.js preview -p ragdoll -l zh
```

## Adding a New Catgirl Persona

1. Open `src/presets.js` and add a new entry to `PRESETS` with:
   - `id`, `icon`
   - `name`, `tagline`, `sample`, and `traits` in `zh`, `en`, and `ja`.
2. Make sure the persona stays fun, friendly, and compatible with the non-negotiable engineering guardrails (never polluting code or commands).
3. Run `npm test` — `test/presets.test.js` automatically verifies every preset across all languages and intensity levels.

## Adding Support for a New AI Agent

1. Open `src/agents.js` and add an entry to `AGENT_DEFINITIONS` with:
   - Accurate `detect({ homeDir, cwd })` heuristics.
   - Verified `resolveTarget({ scope, homeDir, cwd })` paths and mode (`marker` or `dedicated`, plus any required frontmatter).
2. Add unit tests in `test/agents.test.js` and update the agent table in `README.md` and `README.zh-CN.md`.
3. Run `npm run check && npm test` before opening a Pull Request.
