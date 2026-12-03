# Portofolio Habib

Portofolio ID/EN untuk Muhammad Habib. Gunakan Node.js 24 dan npm.

```sh
npm ci
npm run dev
```

Buka [http://localhost:3000/id](http://localhost:3000/id) atau [http://localhost:3000/en](http://localhost:3000/en). Rute awal menggunakan Bahasa Indonesia, dan pilihan bahasa berikutnya disimpan di browser. Tambahkan `/about`, `/projects`, `/resume`, atau `/contact` setelah prefiks bahasa. Gunakan `/id/404` atau `/en/404` untuk meninjau halaman 404.

## Verifikasi dan build

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run start
```

Gunakan `npm run format` untuk memformat kode. Versi paket dipatok di lockfile.

## Warna dan font

Tema gelap adalah awal yang digunakan. Tombol Tema terang menyimpan preferensi di browser. Saat menjalankan `npm run dev`, buka ulang halaman dengan `?accent=amber` atau `?accent=blue` untuk membandingkan preset. Aksen bawaan sementara adalah amber. Ganti nilai `--accent` di `src/app/globals.css` untuk mengubah preset bawaan.

Bricolage Grotesque memberi karakter pada judul, Inter menjaga keterbacaan isi dalam dua bahasa, dan IBM Plex Mono membedakan label teknis. Ketiganya dimuat dari paket lokal melalui `next/font`.

## Konten dan environment

- Edit string antarmuka di `messages/id.json` dan `messages/en.json`.
- Edit tautan sosial, email publik, foto, dan sumber tagline di `content/site.ts`. Daftar skill dan urutan timeline ada di `content/profile.ts`.
- Tambahkan proyek ke kelompok `data`, `uiux`, atau `web` di `content/projects.json`. Gunakan `id` yang sama sebagai kunci di `projects.entry` pada kedua file pesan. Entri pesan memuat `title`, `role`, `summary`, dan `thumbnailAlt`. `tags` merujuk ke kunci di `skills.items`. Untuk thumbnail dan foto, letakkan gambar yang disetujui di `public/` dan gunakan path lokal seperti `/projects/foto.webp`.
- Dashboard menerima provider `looker`, `tableau`, atau `powerbi` dalam data proyek. Isi `embedUrl` dengan URL embed resmi dan `publicUrl` dengan tautan yang boleh dipublikasikan. Pratinjau memakai iframe terbatas dan menyediakan tautan langsung bila ada.
- PDF di `public/cv/` ditandai sementara. Tombol form hanya memeriksa validasi di browser.
- `.env.local.example` menyediakan nama variabel untuk integrasi kontak nanti. Salin ke `.env.local` saat layanan kontak mulai dikonfigurasi. Variabel `NEXT_PUBLIC_TURNSTILE_SITE_KEY` dapat dibaca browser. Simpan kunci Resend dan Turnstile secret di sisi server.

Lihat [PRD](<PRD — Website Portofolio Pribadi Habib.md>), [AGENTS.md](AGENTS.md), dan [PLAN.md](PLAN.md) untuk ruang lingkup dan standar kualitas.
