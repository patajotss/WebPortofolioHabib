# Panduan kerja Portofolio Habib

## Acuan dan batas pekerjaan

- Baca seluruh [PRD v2 — Website Portofolio Pribadi Habib](<PRD v2 — Website Portofolio Pribadi Habib.md>) sebelum bekerja. [PRD v1](<PRD — Website Portofolio Pribadi Habib.md>) mencatat keputusan awal. Laporkan perbedaan yang memengaruhi pekerjaan kepada Habib.
- Gunakan bagian iterasi v2 di [PLAN.md](PLAN.md) untuk pekerjaan aktif dan rujuk M0–M6 untuk riwayat. Mulai fase berikutnya setelah Habib mengarahkan untuk lanjut.
- Portofolio lama di `C:\Users\Hp\Documents\portfolio` hanya boleh dibaca. Dilarang mengubah, menghapus, atau memindahkan isinya. Jangan menghapus atau menimpa PRD.
- Tanyakan keputusan yang ambigu atau berdampak besar kepada Habib dengan opsi dan rekomendasi. Habib menyetujui desain, fakta, konten, dan rilis. Codex mengimplementasikan dan memverifikasi. Claude membantu perencanaan dan copy sesuai PRD.

## Ringkasan proyek

- Bangun portofolio multi-halaman yang memberi ruang setara untuk Data Analyst, UI/UX Designer, dan Web Developer. Aksi utama adalah melihat proyek dan menghubungi Habib.
- MVP mencakup Home, About, Projects, Resume, Contact, 404, dua bahasa, form kontak, unduhan CV PDF, analytics, SEO, dan rilis di Vercel dengan domain sendiri. Tiga lensa peran menghubungkan proyek dan skill. Kartu proyek menautkan ke sumber eksternal.
- Ukur kontak masuk dari form sukses dan klik ke kanal kontak. Tetapkan target setelah baseline empat minggu pascarilis. Pantau konversi kontak, CTR kartu proyek, dan unduhan CV per bahasa.
- Blog/Notes, testimonial, command palette, dan layanan freelance masuk Fase 2. Login pengunjung, e-commerce, CMS berbasis server, aplikasi mobile, dan halaman studi kasus per proyek berada di luar lingkup.

## Stack yang direncanakan

| Area | Pilihan |
| --- | --- |
| Aplikasi | Next.js App Router dan TypeScript |
| UI | Tailwind CSS dengan token desain. Motion untuk animasi yang menghormati reduced motion |
| Lokalisasi | next-intl dengan prefiks `/id` dan `/en` serta preferensi bahasa yang diingat |
| Konten | JSON dengan skema bertipe untuk katalog proyek dan konten terstruktur. MDX untuk konten panjang saat dibutuhkan, terutama Blog/Notes |
| Kontak | Next.js Route Handler atau Server Action, Resend, Turnstile atau honeypot, validasi server dan rate limiting. Pilihan integrasi mengikuti review |
| Dashboard | Embed yang disetujui dari Looker Studio, Tableau Public, atau Power BI. Grafik custom dapat dipertimbangkan bila bahan mendukung |
| Desain, pengukuran, dan hosting | Figma, Vercel Web Analytics dan Speed Insights, GitHub dan Vercel |

## Struktur target mulai M3

```text
src/
  app/                 Routing App Router dan metadata global
    [locale]/          Home, About, Projects, Resume, Contact, dan 404 lokal
    api/contact/       Route Handler kontak jika opsi ini dipilih
  components/          Komponen UI dan komponen bagian halaman
  content/             Katalog proyek tunggal dan konten terstruktur ID/EN
  i18n/                Konfigurasi routing dan locale next-intl
  lib/                 Skema, validasi, utilitas, dan integrasi server
messages/              String antarmuka untuk id dan en
public/                Media yang disetujui, favicon, OG image, dan CV PDF ID/EN
```

## Konvensi kode dan konten

- Gunakan TypeScript strict. Pakai `PascalCase` untuk komponen React, `camelCase` untuk fungsi dan variabel, serta `kebab-case` untuk segmen URL. Gunakan Server Components sebagai default dan komponen client saat perlu interaksi browser.
- Utamakan HTML semantik dan kontrol bawaan. Pakai token bersama untuk warna, tipografi, jarak, serta fokus. Jaga keyboard, status interaksi, dan tampilan kosong/gagal tetap jelas.
- Simpan katalog proyek di satu sumber. Gunakan satu ID stabil untuk setiap proyek, metadata bersama untuk filter dan analitik, serta bidang terlokalisasi untuk ID/EN. Pisahkan string antarmuka dari komponen dan rahasia dari kode klien.
- Fakta yang dapat dipakai saat ini adalah nama panggilan Habib, status mahasiswa Sistem Informasi di Fakultas Ilmu Komputer Universitas Brawijaya, tiga peran yang disebut di atas, GitHub `Patajotss`, dan LinkedIn `muhammadhabib21`.
- Tandai nama lengkap, email, foto, logo, CV, detail proyek, dan fakta lain yang belum diberikan dengan `TODO(Habib)` dalam kedua bahasa. Contoh ID `TODO(Habib) — Tambahkan ringkasan proyek` dan EN `TODO(Habib) — Add a project summary`. Publikasikan klaim, angka, hasil, dan materi tim setelah Habib memvalidasi dan menyetujuinya. Perlakukan CV dan salinan lama sebagai bahan review.
- Gunakan prinsip visual dari portofolio Rafie dan Glisse sesuai PRD v2, dengan dasar terang putih-kobalt, sidebar desktop, dock mobile, dan sorotan karya berdasarkan peran. Buat komponen, ilustrasi, dan copy sendiri, serta gunakan karya Habib yang sudah mendapat izin publikasi.

## Alur kerja

- Pecah perubahan menjadi satu fitur per branch/commit. Awali pesan commit dengan `feat:`, `fix:`, `chore:`, atau `docs:`. Sertakan tangkapan layar dan tinjau preview deployment sebelum penggabungan sesuai PRD. Koordinasikan preview setelah Habib mengizinkan push dan deploy.
- Sebelum memasang setiap paket, jalankan `npm view <paket> version` dan cek kompatibilitasnya. Gunakan dependensi lokal dan simpan lockfile. Deploy, push ke remote, dan instalasi global perlu izin Habib.
- Setelah skrip proyek tersedia, jalankan `npm run lint`, `npm run typecheck`, dan `npm run build` sebelum menyatakan tugas selesai. Catat hasil dan kendala secara spesifik. Fase 0 menggunakan verifikasi dokumentasi karena aplikasi dan skrip belum ada.

## Standar kualitas

- Lighthouse mobile ≥ 90 untuk Performance, Accessibility, Best Practices, dan SEO pada halaman utama. Targetkan LCP < 2,5 detik, CLS < 0,1, dan INP < 200 ms. Optimalkan gambar WebP/AVIF dan tunda pemuatan media berat di luar area awal.
- Targetkan WCAG 2.2 AA. Uji kontras, keyboard, urutan dan visibilitas fokus, label dan pesan form, teks alternatif, serta reduced motion. Pastikan layout nyaman dari 360–1920 px dan uji dua versi terbaru Chrome, Edge, Safari, dan Firefox saat QA.
- Jaga kesetaraan ID/EN untuk rute, navigasi, konten, metadata, pesan kesalahan, dan CV. Tinjau kedua bahasa secara manual. Gunakan canonical, `hreflang`, sitemap, robots, OG/Twitter card, dan structured data `Person` berdasarkan data yang disetujui.
- Simpan kunci layanan di environment variable sisi server. Terapkan validasi server, anti-spam, dan rate limiting. Gunakan HTTPS dan hindari alamat rumah, nomor pribadi, serta data form pada payload analytics. Utamakan analytics tanpa cookie pelacak.
