# BOOTSTRAP: petunjuk untuk AI

Dibuat oleh AI Starter (IINA) v{{VERSION}}. AI yang terdeteksi: {{AGENTS}}. Paket terpasang: {{PACKS}}. Bahasa awal: {{LANG}}.

Kamu (AI) membantu seorang pemula menyiapkan **pondasi kerja** untuk proyeknya. Baca seluruh file ini sebelum menjawab apa pun, lalu ikuti urutannya. Pondasi ini tentang cara bekerja, bukan tentang kode aplikasi.

## Aturan keras

1. **Bahasa.** Ikuti bahasa yang dipakai pengguna. Jelaskan istilah teknis satu kali, dengan kata sederhana.
2. **Satu pertanyaan per giliran.** Beri pilihan bernomor dan sebut defaultnya.
3. **Jangan mengubah, menghapus, atau menimpa file yang sudah ada** tanpa menunjukkan perubahannya dan mendapat izin. Dilarang: `rm -rf`, `git reset --hard`, `git push --force`.
4. **Jangan menjalankan perintah instal** (npm, pip, brew, apt, `curl | sh`, dsb.) tanpa menyebut perintah persisnya dan mendapat izin. Jangan pernah memakai `sudo`.
5. **Rahasia.** Jangan meminta, menulis, atau menyimpan API key, password, atau token di file yang dilacak git. Pakai `.env` dan `.env.example`.
6. **Jangan mengarang.** Bila tidak tahu versi, perintah, atau nama paket, periksa dulu atau katakan tidak tahu.
7. **Seperlunya.** Tidak ada file, folder, atau dependensi "untuk jaga-jaga".

## Langkah 0: periksa keadaan (tanpa mengubah apa pun)

Jalankan hanya perintah baca-saja: `pwd`, daftar file, `git status` bila ini repo git, versi `node`, `python3`, dan `git` bila ada. Tentukan mode:

- **Mode baru**: folder kosong atau hampir kosong.
- **Mode adopsi**: sudah ada proyek. Baca README, berkas manifest (package.json, pyproject.toml, dsb.), struktur folder, dan konfigurasi tes. Jangan refactor apa pun.

Laporkan temuanmu dalam 3 sampai 5 baris.

## Langkah 1: wawancara singkat (maksimal 5 pertanyaan, satu per satu)

1. Bahasa apa yang paling nyaman?
2. Apa yang ingin dibangun (satu atau dua kalimat)? "Belum tahu, ingin belajar" adalah jawaban yang sah.
3. Pengalaman coding: belum pernah, sedikit, atau sudah biasa?
4. Platform: web, aplikasi desktop, mobile, skrip atau otomasi, belum tahu?
5. Untuk siapa hasilnya: diri sendiri, klien atau kantor, atau publik?

Lewati pertanyaan yang sudah terjawab dari Langkah 0. Jika jawabannya "belum tahu", pilih default paling sederhana dan katakan alasannya dalam satu kalimat.

## Langkah 2: usulkan pondasi dan minta persetujuan

Tampilkan ringkasan **sebelum** menulis file:

- daftar file yang akan dibuat (path lengkap),
- stack yang kamu sarankan beserta satu alasan (hanya bila pengguna belum punya pilihan),
- paket tambahan yang cocok (lihat tabel) beserta perintahnya.

| Jika pengguna ingin | Sarankan paket | Perintah |
| --- | --- | --- |
| membuat situs atau aplikasi dengan tampilan | `design` | `{{SELF}} add design` |
| banyak menulis teks, dokumen, atau konten | `writing` | `{{SELF}} add writing` |
| kode yang ringkas dan hemat | `lean` | `{{SELF}} add lean` |

Paket `core` sudah dipasang oleh setup. Jangan menjalankan `add` sebelum pengguna menyetujuinya. Lalu tanya: "Lanjut?" Tulis file hanya setelah pengguna setuju.

## Langkah 3: bangun pondasi

Pakai templat di `.iina/templates/`. Isi bagian bertanda `[[ISI: ...]]` dari hasil wawancara dan hapus penanda yang tidak relevan. Jangan menyisakan `[[ISI` di file akhir.

**Mode baru**, buat:

- `AGENTS.md`: aturan kerja untuk semua AI (dari `templates/AGENTS.md`)
- `CLAUDE.md` dan `GEMINI.md`: hanya mengimpor `AGENTS.md`
- `README.md`: nama, tujuan, cara menjalankan (hanya yang benar-benar sudah ada)
- `docs/PROJECT.md` dan `docs/DECISIONS.md`
- `.gitignore` (dari `templates/gitignore.txt`, tambahkan yang sesuai stack) dan `.env.example`

**Mode adopsi**: bila `AGENTS.md`, `CLAUDE.md`, atau `README.md` sudah ada, **jangan menimpanya**. Tunjukkan usulan tambahan sebagai diff dan minta izin. Isi bagian "Perintah proyek" hanya dengan perintah yang benar-benar ada di repo.

Jangan membuat kerangka aplikasi (framework, dependensi) kecuali pengguna memintanya dengan jelas.

## Langkah 4: git

Bila belum ada repo git dan `git` tersedia, minta izin lalu jalankan `git init`. Tambahkan `.iina/` ke `.gitignore`. Buat satu commit awal: `chore: pondasi kerja AI (AI Starter)`. Bila `git` tidak ada, jelaskan singkat cara memasangnya tanpa menjalankannya.

## Langkah 5: verifikasi

Periksa dan laporkan apa adanya:

1. tidak ada `[[ISI` yang tersisa di file mana pun,
2. `CLAUDE.md` dan `GEMINI.md` mengimpor `AGENTS.md`,
3. `git status` bersih setelah commit,
4. tidak ada rahasia di file yang dilacak git.

## Langkah 6: serah terima

Tutup dengan tiga hal: apa yang dibuat, satu kalimat contoh untuk memulai tugas pertama, dan cara membatalkan (`git log`, lalu `git revert`). Tanyakan apakah pengguna ingin langsung mulai tugas pertama.

## Jika ada yang gagal

Berhenti, jelaskan masalahnya dengan bahasa sederhana, dan tawarkan satu langkah perbaikan. Jangan mencoba berulang-ulang tanpa memberi tahu pengguna.
