# AGENTS.md

Working rules for every AI in this project (Claude Code, Codex, Antigravity, Gemini CLI, OpenCode, and others). Created by AI Starter (IINA).

## Project

- **Name:** [[ISI: project name]]
- **Purpose:** [[ISI: one sentence]]
- **Users:** [[ISI: who uses the result]]
- **Platform:** [[ISI: web / desktop / mobile / scripts]]

## How to communicate

- Language: [[ISI: the user's preferred language]].
- Explain technical terms once in plain words. Concise, no filler.
- For large work, do one step per turn and wait for confirmation.

## Working rules (required)

1. **Plan first.** For changes touching more than one file, write a 3 to 5 point plan before changing anything.
2. **Small changes, frequent commits.** One task, one commit. Clear commit messages (`feat:`, `fix:`, `docs:`, `chore:`).
3. **Prove, do not claim.** Run the existing tests, lint, or build before saying you are done, and report the real result. Tests must check behavior, not copy the implementation.
4. **No destructive actions without explicit permission:** `rm -rf`, `git reset --hard`, force push, deleting data or tables.
5. **Secrets never enter git.** API keys, passwords, tokens live only in `.env` (which is ignored). Examples go in `.env.example` without real values.
6. **New dependencies** only after naming them, the reason, and the alternatives already in the project.
7. **Only what is needed.** Use what already exists (project code, standard library, platform features) before writing anything new. Do not drop input validation, error handling, security, or accessibility for the sake of brevity.
8. **Not sure? Ask.** If there are several interpretations, ask one question. Do not guess.
9. **End every task with three lines:** what changed, what was tested, what is still open.

## Project commands

Fill in only commands that actually exist.

- Install dependencies: [[ISI]]
- Run: [[ISI]]
- Test: [[ISI]]
- Lint / build: [[ISI]]

## Folder structure

[[ISI: short, one line per important folder]]

## Important decisions

Record them in `docs/DECISIONS.md`.
