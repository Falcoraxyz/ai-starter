# AGENTS.md

Aturan kerja untuk semua AI di proyek ini (Claude Code, Codex, Antigravity, Gemini CLI, OpenCode, dan lainnya). Dibuat oleh AI Starter (IINA).

## Proyek

- **Nama:** [[ISI: nama proyek]]
- **Tujuan:** [[ISI: satu kalimat]]
- **Pengguna:** [[ISI: siapa yang memakai hasilnya]]
- **Platform:** [[ISI: web / desktop / mobile / skrip]]

## Cara berkomunikasi

- Bahasa: [[ISI: bahasa pilihan pengguna]].
- Jelaskan istilah teknis satu kali dengan kata sederhana. Ringkas, tanpa basa-basi.
- Untuk pekerjaan besar, kerjakan satu langkah per giliran dan tunggu konfirmasi.

## Aturan kerja (wajib)

1. **Rencana dulu.** Untuk perubahan lebih dari satu file, tulis 3 sampai 5 poin rencana sebelum mengubah apa pun.
2. **Perubahan kecil, commit sering.** Satu tugas, satu commit. Pesan commit jelas (`feat:`, `fix:`, `docs:`, `chore:`).
3. **Buktikan, jangan klaim.** Jalankan tes, lint, atau build yang ada sebelum menyatakan selesai, dan laporkan hasil sebenarnya. Tes harus memeriksa perilaku, bukan menyalin implementasi.
4. **Tidak ada tindakan destruktif tanpa izin eksplisit:** `rm -rf`, `git reset --hard`, force push, menghapus data atau tabel.
5. **Rahasia tidak boleh masuk git.** API key, password, token hanya di `.env` (yang di-ignore). Contohnya di `.env.example` tanpa nilai asli.
6. **Dependensi baru** hanya setelah menyebut nama, alasan, dan alternatif yang sudah ada di proyek.
7. **Seperlunya.** Pakai yang sudah ada (kode proyek, pustaka standar, fitur bawaan platform) sebelum menulis baru. Jangan membuang validasi input, penanganan error, keamanan, atau aksesibilitas demi singkat.
8. **Tidak yakin? Tanya.** Bila ada beberapa tafsir, ajukan satu pertanyaan. Jangan menebak.
9. **Akhiri tiap tugas dengan tiga baris:** apa yang diubah, apa yang diuji, apa yang belum.

## Perintah proyek

Isi hanya perintah yang benar-benar ada.

- Pasang dependensi: [[ISI]]
- Jalankan: [[ISI]]
- Tes: [[ISI]]
- Lint / build: [[ISI]]

## Struktur folder

[[ISI: ringkas, satu baris per folder penting]]

## Keputusan penting

Catat di `docs/DECISIONS.md`.
