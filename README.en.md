<p align="center">
  <img src="assets/logo.svg" width="132" alt="IINA: Roman numeral II followed by NA">
</p>

<h1 align="center">AI Starter</h1>

<p align="center">
  <b>Already have Claude, Codex, or Antigravity but not sure what else to install?</b><br>
  Run one command. Your AI builds the foundation.
</p>

<p align="center">
  <a href="README.md" title="Switch language to Bahasa Indonesia"><img src="https://img.shields.io/badge/ID-Bahasa%20Indonesia-5B6472?style=flat-square" alt="Switch to Bahasa Indonesia"></a>
  <img src="https://img.shields.io/badge/EN-English-0E1330?style=flat-square" alt="English (this page)">
</p>

<p align="center">
  <a href="https://github.com/Falcoraxyz/ai-starter/actions/workflows/ci.yml"><img src="https://github.com/Falcoraxyz/ai-starter/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-0E1330" alt="Node 20+">
  <img src="https://img.shields.io/badge/license-MIT-F5B83D" alt="MIT">
</p>

<p align="center">
  <a href="docs/en/GLOSSARY.md">Glossary</a> ·
  <a href="docs/en/SECURITY.md">Security</a> ·
  <a href="docs/en/ADDING-TOOLS.md">Adding tools</a>
</p>

---

## One command

Open a terminal, go to your **project folder** (an empty folder is fine) and run:

```bash
npx github:Falcoraxyz/ai-starter --lang en
```

You need [Node.js 20+](https://nodejs.org), `git`, and at least one signed-in AI CLI. No `git`? Download this repo as a ZIP, extract it, and run `node bin/ai-starter.mjs` inside your project folder.

Want to look first without changing anything?

```bash
npx github:Falcoraxyz/ai-starter --dry-run --yes --lang en
```

## What happens

1. **Detect.** Looks for `claude`, `codex`, `gemini`, `agy` (Antigravity), and `opencode` on your computer.
2. **Plan.** Shows the exact commands, then asks for permission. By default only one pack is installed: **core**. Other packs only if you pick them.
3. **Foundation.** Prepares a `.iina/` folder in your project with instructions and templates for the AI.
4. **The AI takes over.** Your AI opens with one sentence: *"Read .iina/BOOTSTRAP.md and follow it."* It interviews you (5 questions max), proposes the files to create, and once you agree writes `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `docs/`, `.gitignore`, `.env.example`, then runs `git init` and makes one first commit.

Existing projects are safe too: the AI switches to adoption mode, reads first, and never overwrites existing files.

## Packs

| Pack | What it is | Installed | License |
| --- | --- | --- | --- |
| `core` | [Superpowers](https://github.com/obra/superpowers): the AI thinks first (brainstorming, plan, tests, review) before writing code | automatic | MIT |
| `design` | [Impeccable](https://github.com/pbakaus/impeccable) and [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): a design system per business type plus a UI reviewer. Needs Python 3 | optional | Apache-2.0 / MIT |
| `writing` | [Humanizer](https://github.com/blader/humanizer): cleans up text so it does not read like AI writing | optional | MIT |
| `lean` | [Ponytail](https://github.com/DietrichGebert/ponytail): just-enough code without cutting validation or security | optional | MIT |

Add one any time: `npx github:Falcoraxyz/ai-starter add design`. Beginners should start with `core` only. Installing everything at once clutters your AI, so add packs one by one.

### How automatic is each AI?

| Pack | Claude Code | Codex | Gemini CLI | Antigravity | OpenCode |
| --- | --- | --- | --- | --- | --- |
| `core` | automatic | manual | automatic | automatic | manual |
| `design` | automatic | automatic | automatic | automatic | automatic |
| `writing` | automatic | automatic | automatic | automatic | automatic |
| `lean` | automatic | automatic | manual | manual | manual |

"Manual" means the tool shows you the step (for example typing `/plugins` in Codex) and you run it yourself. The reason: those packs' official commands only exist inside an AI session.

## Commands

```text
ai-starter [setup] [options]   Detect AI tools, install packs, let the AI build the foundation
ai-starter add <pack...>       Install extra packs
ai-starter list                Show all packs
ai-starter doctor              Check your environment

--yes         answer "yes" to every question
--dry-run     only show the plan
--with a,b    include optional packs, e.g. --with design,writing
--agents a,b  limit to specific AI tools, e.g. --agents claude,codex
--scope s     project (default) or global: install skills into this project or at user level
--no-launch   do not open the AI at the end
--lang id|en  display language
```

`--scope` only applies to steps that have both variants. Steps without a scope choice are tagged `scope: tool default` in the plan, meaning they follow that tool's own default.

Claude Code plugin steps follow the scope too: `project` writes to `.claude/settings.json` in the project, `global` uses `--scope user`. The `core` pack is deliberately left at the tool default, because a plugin already installed at another scope is refused by Claude Code until you run `--replace` yourself.

```bash
npx github:Falcoraxyz/ai-starter add design --scope project   # skills in this project folder
npx github:Falcoraxyz/ai-starter add design --scope global    # skills at user level
```

## Is it safe?

- Every command comes from one readable file, [`catalog/catalog.json`](catalog/catalog.json), with a source link for each. Commands are shown before they run.
- Install commands from the catalog may only use `claude`, `codex`, `gemini`, `agy`, or `npx`, with strictly validated arguments. Beyond that the tool only runs `--version` to recognize your AI tools and git, and opens the AI you choose at the end.
- No `sudo`. No telemetry. The tool opens no network connections of its own.
- The tool itself writes only `.iina/` in your project. The install commands you approve may write their own skill files: into the project with `project` scope (for example `.claude/settings.json`), or into your home folder with `global` scope. Everything else in your project is created by your AI, and only after you agree.

Some third-party packs have their own behavior (automatic hooks, optional telemetry). Read [docs/en/SECURITY.md](docs/en/SECURITY.md) before installing optional packs.

## Contributing

Adding an AI or a pack is just editing one JSON file. The guide is in [docs/en/ADDING-TOOLS.md](docs/en/ADDING-TOOLS.md) and [CONTRIBUTING.en.md](CONTRIBUTING.en.md).

## About the name and logo

IINA is the Roman numeral two (**II**, two pillars) followed by **NA**, standing on a single line: the foundation.

This is an independent community project, not affiliated with Anthropic, OpenAI, Google, or the authors of the referenced packs. All product names belong to their owners.

## License

[MIT](LICENSE)
