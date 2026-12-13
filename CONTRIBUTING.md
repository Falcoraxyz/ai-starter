> **Bahasa:** Indonesia · [English](CONTRIBUTING.en.md)

# Berkontribusi

Terima kasih sudah mau membantu pemula. Kontribusi yang paling berguna:

- memperbaiki perintah yang sudah berubah di dokumentasi resmi sebuah paket,
- menambah AI atau paket baru ([panduan](docs/MENAMBAH-ALAT.md)),
- memperbaiki kata-kata yang membingungkan pemula,
- melaporkan hal yang tidak jalan di Windows, macOS, atau Linux.

## Alur

1. Fork, lalu buat cabang: `git checkout -b feat/nama-singkat`.
2. Ubah, lalu jalankan `npm test` (tanpa dependensi, cukup Node 20+).
3. Buka pull request dan isi templatnya. Sertakan tautan dokumentasi resmi untuk setiap perintah yang kamu tambah atau ubah.

## Prinsip

- **Aman dulu.** Tidak ada `sudo`, tidak ada telemetri, tidak ada jaringan di luar perintah yang ditampilkan.
- **Sedikit itu cukup.** Bawaan hanya memasang satu paket. Jangan membuatnya memasang lebih banyak.
- **Jujur.** Jangan menulis klaim yang belum kamu verifikasi. Tandai apa yang belum diuji.
- **Pemula dulu.** Kalimat harus bisa dipahami orang yang baru pertama kali membuka terminal.

Dengan berkontribusi, kamu setuju karyamu dilisensikan di bawah [MIT](LICENSE) dan mengikuti [Kode Etik](CODE_OF_CONDUCT.md).
