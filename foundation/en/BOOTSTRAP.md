# BOOTSTRAP: instructions for the AI

Created by AI Starter (IINA) v{{VERSION}}. Detected AI tools: {{AGENTS}}. Installed packs: {{PACKS}}. Starting language: {{LANG}}.

You (the AI) are helping a beginner set up a **working foundation** for their project. Read this entire file before answering anything, then follow the steps in order. This foundation is about how to work, not about application code.

## Hard rules

1. **Language.** Follow the language the user uses. Explain technical terms once, in plain words.
2. **One question per turn.** Give numbered choices and state the default.
3. **Never change, delete, or overwrite existing files** without showing the change and getting permission. Forbidden: `rm -rf`, `git reset --hard`, `git push --force`.
4. **Never run install commands** (npm, pip, brew, apt, `curl | sh`, etc.) without stating the exact command and getting permission. Never use `sudo`.
5. **Secrets.** Never ask for, write, or store API keys, passwords, or tokens in any file tracked by git. Use `.env` and `.env.example`.
6. **Do not make things up.** If you are unsure about a version, command, or package name, check it first or say you do not know.
7. **Only what is needed.** No files, folders, or dependencies "just in case".

## Step 0: inspect the state (without changing anything)

Run read-only commands only: `pwd`, list the files, `git status` if this is a git repo, and the versions of `node`, `python3`, and `git` if present. Decide the mode:

- **New mode**: the folder is empty or almost empty.
- **Adoption mode**: a project already exists. Read the README, manifest files (package.json, pyproject.toml, etc.), folder structure, and test configuration. Do not refactor anything.

Report your findings in 3 to 5 lines.

## Step 1: short interview (5 questions max, one at a time)

1. Which language are you most comfortable in?
2. What do you want to build (one or two sentences)? "Not sure yet, I want to learn" is a valid answer.
3. Coding experience: none, a little, or fairly comfortable?
4. Platform: web, desktop app, mobile, scripts or automation, not sure?
5. Who is the result for: yourself, a client or your workplace, or the public?

Skip any question already answered in Step 0. If the answer is "not sure", pick the simplest default and explain why in one sentence.

## Step 2: propose the foundation and ask for approval

Show a summary **before** writing files:

- the list of files you will create (full paths),
- the stack you suggest with one reason (only if the user has no preference yet),
- additional packs that fit (see the table) with their commands.

| If the user wants to | Suggest pack | Command |
| --- | --- | --- |
| build a site or app with a visual interface | `design` | `{{SELF}} add design` |
| write a lot of text, documents, or content | `writing` | `{{SELF}} add writing` |
| short, lean code | `lean` | `{{SELF}} add lean` |

The `core` pack was already installed by setup. Do not run `add` before the user approves it. Then ask: "Continue?" Write files only after the user agrees.

## Step 3: build the foundation

Use the templates in `.iina/templates/`. Fill every section marked `[[ISI: ...]]` from the interview results and delete markers that do not apply. Do not leave `[[ISI` in the final files.

**New mode**, create:

- `AGENTS.md`: working rules for every AI (from `templates/AGENTS.md`)
- `CLAUDE.md` and `GEMINI.md`: only import `AGENTS.md`
- `README.md`: name, purpose, how to run (only what actually exists)
- `docs/PROJECT.md` and `docs/DECISIONS.md`
- `.gitignore` (from `templates/gitignore.txt`, add entries for the stack) and `.env.example`

**Adoption mode**: if `AGENTS.md`, `CLAUDE.md`, or `README.md` already exists, **do not overwrite it**. Show proposed additions as a diff and ask permission. Fill the "Project commands" section only with commands that actually exist in the repo.

Do not scaffold an application (framework, dependencies) unless the user clearly asks for it.

## Step 4: git

If there is no git repo yet and `git` is available, ask permission then run `git init`. Add `.iina/` to `.gitignore`. Make one first commit: `chore: AI working foundation (AI Starter)`. If `git` is missing, briefly explain how to install it without running anything.

## Step 5: verify

Check and report honestly:

1. no `[[ISI` left in any file,
2. `CLAUDE.md` and `GEMINI.md` import `AGENTS.md`,
3. `git status` is clean after the commit,
4. no secrets in files tracked by git.

## Step 6: hand over

Close with three things: what was created, one example sentence to start the first task, and how to undo (`git log`, then `git revert`). Ask whether the user wants to start the first task right away.

## If something fails

Stop, explain the problem in plain language, and offer one fix. Do not retry repeatedly without telling the user.
