> **Bahasa:** Indonesia · [English](CHANGELOG.en.md)

# Changelog

## 0.1.0

- Rilis pertama: deteksi AI (Claude Code, Codex, Gemini CLI, Antigravity CLI, OpenCode), paket `core`, `design`, `writing`, `lean`, serta pondasi `.iina/` yang dibangun oleh AI pengguna.
- Mode `--dry-run`, validasi katalog, dan daftar putih program.
- Opsi `--scope project|global` (bawaan `project`) untuk paket `design` dan `writing`: skill dipasang di folder proyek atau di level pengguna.
- Langkah plugin Claude Code di `writing` dan `lean` ikut scope (`project` atau `user`). `core` tetap di default alat agar tidak bentrok dengan plugin yang sudah terpasang. Langkah tanpa pilihan scope ditandai `scope: alat`.
- Dua bahasa (ID/EN) di seluruh repo: dokumentasi, kebijakan di akar, templat GitHub, skrip pemasangan, dan pondasi `.iina/` (BOOTSTRAP plus templat) mengikuti `--lang`.
