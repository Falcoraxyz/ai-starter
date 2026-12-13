> **Language:** English · [Bahasa Indonesia](../MENAMBAH-ALAT.md)

# Adding an AI or a pack

Everything lives in one file: [`../../catalog/catalog.json`](../../catalog/catalog.json). Tests (`npm test`) validate it, so mistakes are caught before merge.

## Adding a pack

Add an object to `packs`:

```json
{
  "id": "example",
  "name":    { "id": "Nama (Indonesia)", "en": "Name (English)" },
  "summary": { "id": "Satu kalimat.",    "en": "One sentence." },
  "homepage": "https://github.com/owner/repo",
  "license": "MIT",
  "steps": [
    { "agent": "claude", "run": ["claude", "plugin", "install", "example@marketplace"], "source": "https://github.com/owner/repo#install" },
    { "agent": "codex",  "manual": { "id": "Langkah manual.", "en": "Manual step." }, "source": "https://github.com/owner/repo#install" }
  ]
}
```

Rules:

1. **Commands must match the pack's official documentation exactly**, and `source` must point to that page. Never write a command from memory.
2. `agent` may be a single id, `agents` (a list; the step runs once if any of them is selected), or `"*"` (any AI).
3. Use `run` when the command can be executed from a shell. Use `manual` when it only exists inside an AI session (e.g. `/plugin ...` with no shell equivalent). Use `scopes` when the tool offers a scope choice:

   ```json
   {
     "agent": "codex",
     "scopes": {
       "project": ["npx", "-y", "skills", "add", "owner/repo", "--agent", "codex"],
       "global":  ["npx", "-y", "skills", "add", "owner/repo", "--global", "--agent", "codex"]
     },
     "source": "https://github.com/owner/repo#install"
   }
   ```

   `run`, `manual`, and `scopes` are mutually exclusive: fill in exactly one. `scopes` keys may only be `project` and `global`. If the user picks a scope with no variant, that step is skipped and reported, never run with the other scope. For Claude Code, `global` maps to `--scope user`.
4. Only programs on the allowlist may run. This applies to `run` and to every variant inside `scopes`. Arguments may contain only letters, digits, and `@ . _ : / # = * + ~ , -`.
5. One pack, one purpose. A pack that changes many things at once will not be accepted.
6. Include `license` and record behavior users should know about (hooks, telemetry, permissions) in `docs/en/SECURITY.md`.
7. Fill in `needs` (e.g. `["python"]`) when a pack requires a prerequisite this tool does not install.

## Adding an AI

Add an object to `agents`: `id`, `name`, `bins` (program names), `install` (the official installation page), and `launch`:

- `{"mode": "arg"}`: the AI accepts the opening prompt as an argument (`claude "..."`).
- `{"mode": "flag", "flag": "-i"}`: through a specific flag (`gemini -i "..."`).
- `{"mode": "manual"}`: opens without a prompt; the user pastes the opening sentence themselves.

Choose `arg` or `flag` **only** after verifying it in that AI's official documentation.

## Adding a program to the allowlist

Change `ALLOWED_BINS` in [`../../src/catalog.mjs`](../../src/catalog.mjs). This is a security change: explain why in the PR and include a test.
