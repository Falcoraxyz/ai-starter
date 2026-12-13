> **Language:** English · [Bahasa Indonesia](../KEAMANAN.md)

# Security

## What this tool does

- Reads `../../catalog/catalog.json` and shows the commands **before** they run.
- Runs each pack's official command in your terminal, with your permission (or `--yes`).
- Writes only the `.iina/` folder into your project. Install commands from the catalog may write into the project (`project` scope) or into your home folder (`global` scope). Other files (`AGENTS.md`, etc.) are created by your AI after you agree.
- Uses no `sudo`, sends no telemetry, and makes no network connections of its own. Connections happen only inside commands you can see (for example `npx` downloading a package).

## What this tool does not do

- It does not install Node.js, Python, or git for you.
- Install commands from the catalog cannot use programs outside the allowlist (`claude`, `codex`, `gemini`, `agy`, `npx`) and reject arguments containing shell characters. The same rules apply to the `project` and `global` variants of any step that uses `scopes`. Beyond that, the tool only runs `--version` (to recognize AI tools and git) and opens the AI you choose at the end.
- It does not touch your existing project files.

## How to check for yourself

1. Read [`../../catalog/catalog.json`](../../catalog/catalog.json). Every step has a `source`: the official page the command comes from.
2. Run `npx github:Falcoraxyz/ai-starter --dry-run --yes --lang en` and read the plan.
3. Install one pack first. Never all at once.

## Things to know about third-party packs

These notes come from each pack's official README. Check the latest version before installing.

- **Impeccable** (`design`): the installer offers a *hook* that scans UI files edited by the AI. Its README notes that the Claude Code command hook runs even when the model is told not to run commands, so read the installed hook before running the AI unattended. The *live mode* feature has an Apply step that, with no active chat session, can call `codex` or `claude` with permissions and the sandbox disabled. Set `IMPECCABLE_LIVE_COPY_AGENT=chat` (or `off`) if you use it, and do not use live mode in a repo you do not trust. Anonymous telemetry can be turned off with `npx impeccable telemetry off` or `DO_NOT_TRACK=1`.
- **UI UX Pro Max** (`design`): uses a Python script (standard library only; its README says it makes no network connections). You must install Python yourself.
- **Superpowers** (`core`): the optional *visual companion* feature loads a logo from their site that includes a version number. Turn it off with the `SUPERPOWERS_DISABLE_TELEMETRY` environment variable.
- **Humanizer** (`writing`): for Gemini, Antigravity, and OpenCode the `--agent '*'` command installs for every AI the Skills CLI supports, not only the ones you use.
- **Ponytail** (`lean`): install only from `DietrichGebert/ponytail` (GitHub) or `@dietrichgebert/ponytail` (npm). In Codex you must trust its hook manually through `/hooks`.
- **Claude Code** (plugin packs): `project` scope writes `.claude/settings.json` in your project and records the install in the global registry `~/.claude/plugins/`. If the plugin is already installed at another scope, Claude Code refuses and suggests `--replace`; this tool never adds `--replace` automatically, because that moves the plugin away from where it was installed. Before deleting a project folder, run `claude plugin uninstall <plugin> --scope project` and `claude plugin marketplace remove <name> --scope project` inside it; otherwise a disabled entry stays behind in the global registry.

## Reporting a vulnerability

See [SECURITY.en.md](../../SECURITY.en.md).
