#!/usr/bin/env sh
# Menjalankan AI Starter dari salinan repo ini (macOS, Linux, WSL, Git Bash).
# Runs AI Starter from a copy of this repo (macOS, Linux, WSL, Git Bash).
set -eu
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 20+ belum terpasang. Pasang dari https://nodejs.org lalu jalankan lagi." >&2
  echo "Node.js 20+ is not installed. Get it from https://nodejs.org and run again." >&2
  exit 1
fi
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec node "$here/bin/ai-starter.mjs" "$@"
