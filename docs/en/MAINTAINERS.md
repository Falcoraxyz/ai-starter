> **Language:** English · [Bahasa Indonesia](../PENGELOLA.md)

# For repo maintainers

## First time

1. Replace the owner placeholder with your GitHub username:

   ```bash
   node scripts/set-owner.mjs <github-username>
   ```

2. Run the tests: `npm test`.
3. Create the repo on GitHub, then push:

   ```bash
   git init && git add . && git commit -m "feat: AI Starter (IINA) v0.1.0"
   git branch -M main
   git remote add origin https://github.com/Falcoraxyz/ai-starter.git
   git push -u origin main
   ```

4. In **Settings → General → Social preview**, upload **one** image: `assets/social-preview-ID.png` (1280×640, about 73 KB) for the Indonesian audience, or `assets/social-preview-EN.png` for the English version. GitHub stores only one image per repo, so pick the one that represents it best; the other file is still useful for manual uploads elsewhere (posts, npm, and so on).
5. In **Settings → Code security**, enable *Private vulnerability reporting* (used by `SECURITY.md`).
6. Add topics: `ai`, `claude-code`, `codex`, `antigravity`, `agents-md`, `beginners`, `skills`.
7. Tag a release so users can pin a version: `git tag v0.1.0 && git push --tags`. Users who want a fixed version run `npx github:Falcoraxyz/ai-starter#v0.1.0`.

## Updating the catalog

Third-party install commands can change. Before a release, re-check every `source` in `catalog/catalog.json` against the official README. For steps with `scopes`, also run the tool's `--help` and confirm the scope flags (`--scope`, `--global`) are still right in both variants.

## Keeping both languages in sync

The repo ships in Indonesian (ID) and English (EN). Whenever you change something user-facing, change both sides in the same PR:

| Pair | Indonesian | English |
| --- | --- | --- |
| README | `README.md` | `README.en.md` |
| Docs | `docs/*.md` | `docs/en/*.md` |
| Root policies | `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md` | the same name with `.en.md` |
| CLI text | `id` object in `src/i18n.mjs` | `en` object in `src/i18n.mjs` |
| Catalog text | `id` field in `catalog/catalog.json` | `en` field in `catalog/catalog.json` |
| Foundation | `foundation/id/` | `foundation/en/` |

The foundation folders must contain exactly the same file paths; a test enforces this. Keep the `[[ISI: ...]]` markers identical in both languages.
