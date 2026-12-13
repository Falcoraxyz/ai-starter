> **Language:** English · [Bahasa Indonesia](CHANGELOG.md)

# Changelog

## 0.1.0

- First release: AI detection (Claude Code, Codex, Gemini CLI, Antigravity CLI, OpenCode), the `core`, `design`, `writing`, and `lean` packs, and the `.iina/` foundation built by the user's AI.
- `--dry-run` mode, catalog validation, and a program allowlist.
- `--scope project|global` option (default `project`) for the `design` and `writing` packs: install skills into the project folder or at user level.
- Claude Code plugin steps in `writing` and `lean` follow the scope (`project` or `user`). `core` stays at the tool default so it cannot collide with an already-installed plugin. Steps without a scope choice are tagged `scope: tool default`.
- Bilingual (ID/EN) across the repo: docs, root policies, GitHub templates, install scripts, and the `.iina/` foundation (BOOTSTRAP plus templates) follow `--lang`.
