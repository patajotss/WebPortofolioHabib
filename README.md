# Portofolio Habib

Fondasi portofolio ID/EN untuk Muhammad Habib. Gunakan Node.js 24 dan npm.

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
- Edit tautan sosial dan sumber tagline di `content/site.ts`, serta isi proyek di `content/projects.json`. Katalog memakai kategori `data`, `uiux`, dan `web`. Judul, ringkasan, label tautan, dan teks alternatif memiliki versi ID/EN.
- `.env.local.example` menyediakan nama variabel untuk integrasi kontak nanti. Salin ke `.env.local` saat layanan kontak mulai dikonfigurasi. Variabel `NEXT_PUBLIC_TURNSTILE_SITE_KEY` dapat dibaca browser. Simpan kunci Resend dan Turnstile secret di sisi server.

Lihat [PRD](<PRD — Website Portofolio Pribadi Habib.md>), [AGENTS.md](AGENTS.md), dan [PLAN.md](PLAN.md) untuk ruang lingkup dan standar kualitas.
