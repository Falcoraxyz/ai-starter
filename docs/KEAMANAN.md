> **Bahasa:** Indonesia · [English](en/SECURITY.md)

# Keamanan

## Apa yang dilakukan alat ini

- Membaca `catalog/catalog.json` dan menampilkan perintahnya **sebelum** dijalankan.
- Menjalankan perintah resmi tiap paket di terminal-mu, dengan izinmu (atau `--yes`).
- Menulis hanya folder `.iina/` di folder proyekmu. Perintah pemasangan dari katalog bisa menulis ke folder proyek (scope `project`) atau ke home (scope `global`). File lain (`AGENTS.md`, dll.) dibuat oleh AI-mu setelah kamu setuju.
- Tidak memakai `sudo`, tidak mengirim telemetri, tidak membuat koneksi jaringan sendiri. Koneksi hanya terjadi di dalam perintah yang kamu lihat (misalnya `npx` mengunduh paket).

## Apa yang tidak dilakukan alat ini

- Tidak memasang Node.js, Python, atau git untukmu.
- Perintah pemasangan dari katalog tidak bisa memakai program di luar daftar putih (`claude`, `codex`, `gemini`, `agy`, `npx`) dan tidak menerima argumen dengan karakter shell. Aturan yang sama berlaku untuk varian `project` dan `global` pada langkah ber-`scopes`. Di luar itu alat ini hanya menjalankan `--version` (untuk mengenali AI dan git) dan membuka AI pilihanmu di akhir.
- Tidak menyentuh file proyekmu yang sudah ada.

## Cara memeriksa sendiri

1. Baca [`catalog/catalog.json`](../catalog/catalog.json). Tiap langkah punya `source`: halaman resmi tempat perintah itu berasal.
2. Jalankan `npx github:Falcoraxyz/ai-starter --dry-run --yes` dan baca rencananya.
3. Pasang satu paket dulu. Jangan semuanya sekaligus.

## Hal yang perlu kamu tahu tentang paket pihak ketiga

Catatan ini diambil dari README resmi masing-masing paket. Periksa versi terbaru sebelum memasang.

- **Impeccable** (`design`): installer menawarkan *hook* yang memindai file UI yang diedit AI. README-nya mencatat bahwa hook perintah di Claude Code berjalan walau model dilarang menjalankan perintah, jadi baca hook yang terpasang sebelum menjalankan AI tanpa pengawasan. Fitur *live mode* punya langkah Apply yang, bila tidak ada sesi chat aktif, dapat memanggil `codex` atau `claude` dengan izin dan sandbox dimatikan. Atur `IMPECCABLE_LIVE_COPY_AGENT=chat` (atau `off`) bila memakainya, dan jangan pakai live mode di repo yang tidak kamu percaya. Telemetri anonim bisa dimatikan dengan `npx impeccable telemetry off` atau `DO_NOT_TRACK=1`.
- **UI UX Pro Max** (`design`): memakai skrip Python (hanya pustaka standar; README-nya menyebut tidak ada koneksi jaringan). Python harus kamu pasang sendiri.
- **Superpowers** (`core`): fitur opsional *visual companion* memuat logo dari situs mereka yang menyertakan nomor versi. Matikan dengan variabel lingkungan `SUPERPOWERS_DISABLE_TELEMETRY`.
- **Humanizer** (`writing`): untuk Gemini, Antigravity, dan OpenCode, perintah `--agent '*'` memasang untuk semua AI yang didukung Skills CLI, bukan hanya yang kamu pakai.
- **Ponytail** (`lean`): pasang hanya dari `DietrichGebert/ponytail` (GitHub) atau `@dietrichgebert/ponytail` (npm). Di Codex, kamu harus mempercayai hook-nya secara manual lewat `/hooks`.
- **Claude Code** (paket plugin): scope `project` menulis `.claude/settings.json` di proyekmu dan mencatat pemasangan di registri global `~/.claude/plugins/`. Bila plugin sudah terpasang di scope lain, Claude Code menolak dan menyarankan `--replace`; alat ini tidak menambahkan `--replace` otomatis karena itu memindahkan plugin darimana ia dipasang. Sebelum menghapus folder proyek, jalankan `claude plugin uninstall <plugin> --scope project` dan `claude plugin marketplace remove <nama> --scope project` di folder itu; kalau tidak, entri nonaktif tertinggal di registri global.

## Melaporkan celah

Lihat [SECURITY.md](../SECURITY.md).
