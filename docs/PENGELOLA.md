> **Bahasa:** Indonesia · [English](en/MAINTAINERS.md)

# Untuk pengelola repo

## Pertama kali

1. Ganti penanda pemilik dengan username GitHub-mu:

   ```bash
   node scripts/set-owner.mjs <username-github>
   ```

2. Jalankan tes: `npm test`.
3. Buat repo di GitHub, lalu dorong:

   ```bash
   git init && git add . && git commit -m "feat: AI Starter (IINA) v0.1.0"
   git branch -M main
   git remote add origin https://github.com/Falcoraxyz/ai-starter.git
   git push -u origin main
   ```

4. Di **Settings → General → Social preview**, unggah **satu** gambar: `assets/social-preview-ID.png` (1280×640, sekitar 73 KB) untuk audiens Indonesia, atau `assets/social-preview-EN.png` untuk versi Inggris. GitHub hanya menyimpan satu gambar per repo, jadi pilih yang paling mewakili; file satunya tetap berguna untuk unggahan manual di tempat lain (postingan, npm, dan sebagainya).
5. Di **Settings → Code security**, aktifkan *Private vulnerability reporting* (dipakai oleh `SECURITY.md`).
6. Tambahkan topik: `ai`, `claude-code`, `codex`, `antigravity`, `agents-md`, `beginners`, `skills`.
7. Beri tag rilis agar pengguna bisa menyematkan versi: `git tag v0.1.0 && git push --tags`. Pengguna yang ingin versi tetap memakai `npx github:Falcoraxyz/ai-starter#v0.1.0`.

## Memperbarui katalog

Perintah instalasi paket pihak ketiga bisa berubah. Sebelum rilis, cocokkan ulang setiap `source` di `catalog/catalog.json` dengan README resminya. Untuk langkah ber-`scopes`, jalankan juga `--help` alatnya dan pastikan flag scope (`--scope`, `--global`) masih sama di kedua varian.

## Menjaga dua bahasa tetap sejajar

Repo ini punya versi Indonesia (ID) dan Inggris (EN). Setiap perubahan yang dilihat pengguna harus mengubah kedua sisi dalam satu PR:

| Pasangan | Indonesia | Inggris |
| --- | --- | --- |
| README | `README.md` | `README.en.md` |
| Dokumentasi | `docs/*.md` | `docs/en/*.md` |
| Kebijakan di akar | `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md` | nama sama dengan akhiran `.en.md` |
| Teks CLI | objek `id` di `src/i18n.mjs` | objek `en` di `src/i18n.mjs` |
| Teks katalog | field `id` di `catalog/catalog.json` | field `en` di `catalog/catalog.json` |
| Pondasi | `foundation/id/` | `foundation/en/` |

Kedua folder pondasi wajib berisi path file yang persis sama; ada tes yang memeriksanya. Penanda `[[ISI: ...]]` juga harus sama di kedua bahasa.
