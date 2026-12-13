> **Language:** English · [Bahasa Indonesia](CONTRIBUTING.md)

# Contributing

Thanks for helping beginners. The most useful contributions:

- fixing commands that have changed in a pack's official documentation,
- adding a new AI or pack ([guide](docs/en/ADDING-TOOLS.md)),
- fixing wording that confuses beginners,
- reporting things that do not work on Windows, macOS, or Linux.

## Workflow

1. Fork, then create a branch: `git checkout -b feat/short-name`.
2. Make your change, then run `npm test` (no dependencies, just Node 20+).
3. Open a pull request and fill in the template. Include a link to the official documentation for every command you add or change.

## Principles

- **Safety first.** No `sudo`, no telemetry, no network beyond the commands shown.
- **Enough is enough.** By default the tool installs one pack. Do not make it install more.
- **Honest.** Do not write claims you have not verified. Mark what has not been tested.
- **Beginners first.** Sentences must be understandable to someone opening a terminal for the very first time.

By contributing, you agree that your work is licensed under [MIT](LICENSE) and that you follow the [Code of Conduct](CODE_OF_CONDUCT.en.md).
