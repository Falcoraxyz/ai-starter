> **Bahasa:** Indonesia · [English](en/ADDING-TOOLS.md)

# Menambah AI atau paket

Semua daftar ada di satu file: [`catalog/catalog.json`](../catalog/catalog.json). Tes (`npm test`) memvalidasinya, jadi kesalahan ketahuan sebelum merge.

## Menambah paket

Tambahkan objek ke `packs`:

```json
{
  "id": "contoh",
  "name":    { "id": "Nama (Indonesia)", "en": "Name (English)" },
  "summary": { "id": "Satu kalimat.",    "en": "One sentence." },
  "homepage": "https://github.com/pemilik/repo",
  "license": "MIT",
  "steps": [
    { "agent": "claude", "run": ["claude", "plugin", "install", "contoh@pasar"], "source": "https://github.com/pemilik/repo#install" },
    { "agent": "codex",  "manual": { "id": "Langkah manual.", "en": "Manual step." }, "source": "https://github.com/pemilik/repo#install" }
  ]
}
```

Aturan:

1. **Perintah harus persis seperti di dokumentasi resmi paket**, dan `source` menunjuk ke halaman itu. Jangan menulis perintah dari ingatan.
2. `agent` bisa satu id, `agents` (daftar; langkah dijalankan sekali bila salah satunya dipilih), atau `"*"` (AI mana pun).
3. Pakai `run` bila perintah bisa dijalankan dari shell. Pakai `manual` bila hanya ada di dalam sesi AI (mis. `/plugin ...` tanpa padanan shell). Pakai `scopes` bila alatnya punya pilihan scope:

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

   `run`, `manual`, dan `scopes` saling eksklusif: isi tepat satu. Kunci `scopes` hanya boleh `project` dan `global`. Kalau pengguna memilih scope yang tidak punya varian, langkah itu dilewati dan dilaporkan, bukan dijalankan dengan scope lain. Untuk Claude Code, `global` dipetakan ke `--scope user`.
4. Hanya program di daftar putih yang boleh dijalankan. Aturan ini berlaku untuk `run` maupun setiap varian di `scopes`. Argumen hanya boleh berisi huruf, angka, dan `@ . _ : / # = * + ~ , -`.
5. Satu paket, satu tujuan. Paket yang mengubah banyak hal sekaligus tidak akan diterima.
6. Cantumkan `license` dan catat perilaku yang perlu diketahui pengguna (hook, telemetri, izin) di `docs/KEAMANAN.md` (dan `docs/en/SECURITY.md`).
7. Isi `needs` (mis. `["python"]`) bila paket butuh prasyarat yang tidak dipasang alat ini.

## Menambah AI

Tambahkan objek ke `agents`: `id`, `name`, `bins` (nama program), `install` (halaman resmi pemasangan), dan `launch`:

- `{"mode": "arg"}`: AI menerima prompt awal sebagai argumen (`claude "..."`).
- `{"mode": "flag", "flag": "-i"}`: lewat flag tertentu (`gemini -i "..."`).
- `{"mode": "manual"}`: dibuka tanpa prompt; pengguna menempel sendiri kalimat awalnya.

Pilih `arg` atau `flag` **hanya** setelah memverifikasinya di dokumentasi resmi AI itu.

## Menambah program ke daftar putih

Ubah `ALLOWED_BINS` di [`src/catalog.mjs`](../src/catalog.mjs). Ini perubahan keamanan: jelaskan alasannya di PR dan sertakan tes.
