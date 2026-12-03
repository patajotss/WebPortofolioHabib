# PRD — Website Portofolio Pribadi Habib

Versi 1.0 (draft untuk review) · 3 Desember 2026 · Disusun oleh Project Manager (Claude) bersama Habib

## 1. Ringkasan Eksekutif

Dokumen ini mendefinisikan kebutuhan produk untuk website portofolio pribadi Habib. Website ini berfungsi sebagai **alat personal branding** yang menampilkan tiga peran profesional sekaligus: **Data Analyst, UI/UX Designer, dan Web Developer**. Website dibangun multi-halaman, dua bahasa (Indonesia dan Inggris), bergaya kreatif dengan referensi visual dari situs Hermes Agent (Nous Research), dan dikembangkan oleh Habib bersama Codex lalu di-deploy ke Vercel.

Indikator sukses utama: **jumlah kontak masuk** (pesan lewat form dan klik ke kanal kontak).

## 2. Latar Belakang & Masalah

- Habib memiliki portofolio versi sebelumnya (folder lokal `C:\\Users\\Hp\\Documents\\portfolio`) yang akan dibangun ulang dengan arah desain dan struktur baru.
- Tiga peran yang ditonjolkan menuntut website yang mampu bercerita secara terpadu, bukan tiga portofolio terpisah. Pengunjung dengan kebutuhan berbeda harus cepat menemukan bukti kemampuan yang relevan.
- Konten (bio, ringkasan project, CV) belum seluruhnya tersedia dan perlu disusun bersama.
- Belum ada identitas visual baku (logo, palet warna, font) maupun foto profesional.

**Masalah yang diselesaikan:** pengunjung (recruiter, klien, dosen) perlu memahami siapa Habib, apa keahliannya, dan bukti kerjanya dalam waktu singkat, lalu terdorong untuk menghubungi.

## 3. Tujuan & Success Metrics

### Tujuan

1. Membangun personal branding yang kuat, konsisten, dan mudah diingat.
2. Menampilkan bukti kemampuan di tiga peran secara setara melalui project nyata.
3. Mendorong pengunjung menghubungi Habib.
4. Menyediakan fondasi yang mudah dirawat dan dikembangkan (blog, project baru, bahasa).

### Metrik

| Metrik | Definisi | Target (usulan awal) |
| --- | --- | --- |
| **Kontak masuk (utama)** | Submit form kontak + klik email, LinkedIn, WhatsApp (jika dipakai) | Ditetapkan setelah baseline 4 minggu pasca-launch |
| Rasio konversi kontak | Kontak masuk ÷ pengunjung unik | Dipantau bulanan |
| CTR kartu project | Klik link project ÷ tampilan halaman Projects | Dipantau per project |
| Unduhan CV | Jumlah klik tombol download CV | Dipantau per bahasa |
| Kualitas teknis | Lighthouse (mobile) Performance, Accessibility, Best Practices, SEO | ≥ 90 untuk semua |

Catatan: angka target kontak sengaja belum dikunci karena belum ada data baseline. Target dibuat setelah data riil terkumpul.

## 4. Target Pengguna & Persona

| Persona | Kebutuhan | Yang dicari dalam 60 detik pertama |
| --- | --- | --- |
| Recruiter / HRD | Menilai kecocokan dengan lowongan, cepat | Posisi/peran, pendidikan, CV, kanal kontak |
| Hiring manager teknis | Menilai kedalaman teknis dan cara berpikir | Project, stack, dashboard/prototipe, GitHub |
| Klien freelance | Menilai apakah Habib bisa menyelesaikan kebutuhan mereka | Contoh hasil, layanan, cara menghubungi |
| Dosen / akademisi / komunitas | Mengenal latar akademik dan karya | Pendidikan, project akademik, sertifikasi |

## 5. Positioning & Brand

- **Value proposition:** satu orang yang bisa menganalisis data, merancang pengalaman, dan membangun produk web dari ujung ke ujung.
- **Kepribadian brand:** kreatif, tajam, terstruktur, hangat.
- **Pilihan arah tagline (untuk dipilih/dimodifikasi Habib):** (a) “Data, desain, dan kode dalam satu cerita.” (b) “Dari insight sampai interface.” (c) “Menganalisis, merancang, membangun.”
- **Prinsip konten:** hanya menampilkan klaim, angka, dan hasil yang benar-benar dapat divalidasi. Tidak ada klaim yang dikarang.

## 6. Ruang Lingkup

### MVP (rilis pertama)

Home, About, Projects, Resume/Journey, Contact, dua bahasa (ID/EN), form kontak, download CV, analytics, SEO dasar, deploy Vercel + domain.

### Fase 2 (setelah MVP stabil)

Blog/Notes, testimonial, command palette, halaman layanan freelance, perbaikan berdasarkan data analytics.

### Di luar lingkup

Sistem login/akun pengunjung, e-commerce, CMS berbasis server, aplikasi mobile, halaman studi kasus per project (kartu cukup menautkan ke sumber eksternal).

## 7. Sitemap & Struktur Halaman

Struktur URL memakai prefix bahasa: `/id/...` dan `/en/...`.

| Halaman | Tujuan | Konten utama |
| --- | --- | --- |
| **Home** | Kesan pertama dan arahan ke aksi | Hero (nama, headline, CTA), pemilih peran (Data / UI-UX / Web), featured projects, ringkasan skill, CTA kontak |
| **About** | Membangun kedekatan dan kredibilitas | Cerita singkat, foto, nilai kerja, pendidikan, skill per peran, sertifikasi |
| **Projects** | Bukti kemampuan | Kartu project + filter kategori, link ke GitHub / live demo / Figma / dashboard |
| **Resume** | Informasi formal | Timeline pendidikan & pengalaman, tombol download CV (ID/EN) |
| **Contact** | Konversi utama | Form, link langsung (email, LinkedIn, GitHub), keterangan waktu respons |
| **Blog/Notes** (Fase 2) | Menunjukkan cara berpikir | Daftar dan detail artikel |
| **404** | Menjaga pengalaman | Halaman error bergaya brand + tautan kembali |

## 8. Functional Requirements

Prioritas memakai skala MoSCoW: **Must**, **Should**, **Could**.

### Global

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-01 | Navigasi sticky multi-halaman dengan menu mobile | Must |
| FR-02 | Pergantian bahasa ID/EN, URL per bahasa, pilihan bahasa diingat | Must |
| FR-03 | Tema gelap sebagai default, toggle terang | Should |
| FR-04 | Footer berisi link sosial dan CTA kontak | Must |
| FR-05 | Animasi scroll dan micro-interaction yang menghormati pengaturan reduced-motion | Should |
| FR-06 | Halaman 404 bergaya brand | Should |

### Home

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-07 | Hero: nama, headline, sub-headline, dua CTA (Lihat Project, Hubungi Saya) | Must |
| FR-08 | Pemilih peran (Data / UI-UX / Web) yang menyorot project dan skill terkait | Should |
| FR-09 | Section featured projects (3–4 item) | Must |
| FR-10 | Ringkasan skill dan sorotan yang dapat dibuktikan | Should |
| FR-11 | CTA kontak di akhir halaman | Must |

### Projects

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-12 | Kartu project: thumbnail, judul, ringkasan 1–2 kalimat, tag peran dan teknologi, link eksternal | Must |
| FR-13 | Filter kategori (Semua, Data Analyst, UI/UX, Web) | Must |
| FR-14 | Embed dashboard interaktif (Looker Studio, Tableau Public, Power BI, atau chart custom) | Should |
| FR-15 | Data project tersimpan di satu sumber terstruktur (JSON/MDX) agar mudah ditambah | Must |
| FR-16 | Pencarian berdasarkan tag | Could |

### About & Resume

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-17 | Cerita singkat dan foto profesional | Must |
| FR-18 | Timeline pendidikan dan pengalaman | Must |
| FR-19 | Skill dikelompokkan per peran | Must |
| FR-20 | Sertifikasi dengan link verifikasi | Should |
| FR-21 | Tombol download CV PDF dalam bahasa Indonesia dan Inggris | Must |

### Contact

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-22 | Form (nama, email, topik, pesan) dengan validasi, perlindungan spam, dan notifikasi ke email Habib | Must |
| FR-23 | Pesan konfirmasi sukses/gagal yang jelas | Must |
| FR-24 | Link langsung ke email, LinkedIn, GitHub | Must |
| FR-25 | Tombol salin email | Could |

### Pengukuran, SEO, dan Fase 2

| ID | Requirement | Prioritas |
| --- | --- | --- |
| FR-26 | Analytics dan event tracking (lihat bagian 13) | Must |
| FR-27 | Meta tag, Open Graph image, sitemap, robots, structured data | Must |
| FR-28 | Blog/Notes berbasis MDX | Could |
| FR-29 | Section testimonial (setelah testimoni tersedia) | Could |
| FR-30 | Command palette (Ctrl/Cmd + K) untuk navigasi cepat | Could |

## 9. Non-Functional Requirements

- **Performa:** Lighthouse mobile ≥ 90; LCP < 2,5 detik, CLS < 0,1, INP < 200 ms; gambar dalam format modern (WebP/AVIF) dan dioptimasi.
- **Responsif:** nyaman dari lebar 360 px sampai 1920 px.
- **Kompatibilitas:** dua versi terbaru Chrome, Edge, Safari, dan Firefox.
- **Aksesibilitas:** target WCAG 2.2 AA (kontras, navigasi keyboard, teks alternatif, fokus terlihat).
- **Keamanan:** HTTPS, rahasia (API key) hanya di environment variable, rate limiting dan anti-spam pada form.
- **Privasi:** tidak menampilkan alamat rumah atau nomor pribadi; analytics sedapat mungkin tanpa cookie pelacak.
- **Maintainability:** kode di GitHub, konten terpisah dari komponen, README yang jelas, deploy otomatis dari branch utama dengan preview deployment.

## 10. Desain & UX Direction

### Referensi: hermes-agent.nousresearch.com

Berdasarkan konten halaman yang berhasil dibaca, ciri struktural referensi ini:

- Hero dengan headline besar dan singkat (“The Agent That Grows With You”) serta CTA yang jelas.
- Fitur disajikan sebagai blok bernomor (#1, #2, ...) dengan label kategori pendek dan satu judul tegas per blok, masing-masing dengan ilustrasi.
- Elemen teknis yang ditonjolkan (perintah install dalam blok kode) memberi kesan produk yang “nyata”.
- Bagian FAQ ringkas, footer besar bergaya, dan warna tema browser biru pekat (`#0000f2`).

Catatan: palet lengkap, tipografi, dan gaya animasi belum dapat dipastikan dari teks saja. Langkah desain wajib mencakup analisis screenshot referensi (lihat bagian 15).

### Arah identitas visual (usulan, perlu persetujuan Habib)

- **Adaptasi, bukan salinan:** meminjam prinsip (tipografi besar, kontras tinggi, blok bernomor, ilustrasi khas), bukan aset atau tata letak yang persis sama.
- **Konsep “tiga lensa”:** Data, UI/UX, dan Web masing-masing punya aksen/ikon sendiri dalam satu sistem warna.
- **Palet:** tema gelap dengan satu warna aksen dominan. Dua kandidat untuk diuji di moodboard: aksen biru elektrik (mengikuti referensi) atau aksen gold/amber dari versi sebelumnya.
- **Tipografi:** satu font display ekspresif + satu font teks yang sangat terbaca + satu font mono untuk elemen teknis (tag, kode).
- **Identitas dasar:** monogram atau logo sederhana dan favicon (belum ada, perlu dibuat).
- **Gaya kreatif yang terkendali:** animasi hanya untuk memperkuat cerita; tidak boleh menurunkan performa atau keterbacaan.

### Prinsip UX

1. Dalam 5 detik pengunjung tahu siapa Habib dan apa perannya.
2. Dalam 30 detik pengunjung menemukan minimal satu project relevan.
3. CTA kontak selalu terjangkau (navigasi, akhir halaman, footer).
4. Konten ID dan EN setara kualitasnya, bukan terjemahan mesin mentah.

### Deliverable desain

Moodboard, style guide (warna, font, spacing, komponen), wireframe tiap halaman, desain high-fidelity desktop dan mobile di Figma, serta aset OG image.

## 11. Rekomendasi Arsitektur & Tech Stack

| Area | Rekomendasi | Alasan |
| --- | --- | --- |
| Framework | Next.js (App Router) + TypeScript | Routing multi-halaman, i18n, SEO, dan integrasi Vercel terbaik |
| Styling | Tailwind CSS | Cepat, konsisten, cocok dengan design tokens |
| Animasi | Framer Motion (Motion) | Animasi deklaratif, mendukung reduced-motion |
| i18n | next-intl | Routing per bahasa dan manajemen terjemahan |
| Konten | MDX + file JSON bertipe di repo | Cukup untuk portofolio; tanpa biaya dan kompleksitas CMS |
| CMS | **Tidak diperlukan di v1** | Edit lewat Git sudah memadai; opsi naik kelas: Sanity atau Decap CMS |
| Chart/dashboard | Embed Looker Studio/Tableau Public/Power BI atau Recharts/Plotly | Mendukung peran Data Analyst |
| Form kontak | Route Handler/Server Action + Resend + Cloudflare Turnstile (atau honeypot) | Email andal dan anti-spam ringan |
| Analytics | Vercel Web Analytics + Speed Insights; Plausible atau GA4 opsional | Ringan dan ramah privasi |
| Hosting & CI/CD | Vercel + GitHub, preview deployment per branch | Sesuai rencana Habib |
| Desain | Figma | Standar industri; cocok untuk portofolio UI/UX |

Catatan: versi paket dan detail konfigurasi diverifikasi saat implementasi. Rekomendasi domain: nama pendek dan mudah dieja (misalnya berbasis nama sendiri), dengan ekstensi seperti `.com`, `.dev`, atau `.id`. Keputusan akhir ada pada Habib.

## 12. Content Plan

### Inventaris konten

| Konten | Penyedia | Catatan |
| --- | --- | --- |
| Foto profesional | Habib | Latar bersih, resolusi tinggi |
| Logo/monogram dan favicon | Habib + Codex | Dibuat saat fase desain |
| Headline, bio, dan copy ID/EN | Draft oleh Claude, review Habib | Gaya kreatif tapi tetap faktual |
| Daftar project + ringkasan (resume) | Habib kirim bahan, Claude bantu merapikan | Format sesuai template kartu |
| Screenshot/thumbnail project | Habib | Rasio konsisten |
| CV PDF (ID dan EN) | Habib | Satu sumber kebenaran untuk timeline |
| Sertifikasi dan link verifikasi | Habib | Termasuk sertifikasi yang sudah dimiliki |
| Link sosial | Habib | Lihat bagian 14 |
| Testimonial | Habib (jika ada) | Opsional, Fase 2 |

### Kandidat project untuk kartu (perlu dikonfirmasi Habib)

COVID-19 Risk Analysis, ClimateNow, OJSDef, model prediksi harga rumah Jabodetabek, dan chatbot mentor personal Sekolah Rakyat (Tim 5 AITF). Daftar akhir mengikuti resume project yang akan Habib kirim. Untuk project tim, konfirmasi kesediaan dan batas informasi yang boleh dipublikasikan.

### Template kartu project

Judul · Peran Habib · Ringkasan 1–2 kalimat (masalah dan pendekatan) · Tag teknologi · Kategori (Data / UI-UX / Web) · Link (GitHub / Live / Figma / Dashboard / Laporan) · Thumbnail.

### Pedoman copy

Singkat, konkret, aktif. Hasil dan angka hanya ditulis jika sudah tervalidasi dan dapat dirujuk. Hindari klaim berlebihan.

## 13. SEO, Analytics & Tracking

### SEO

- Metadata unik per halaman dan per bahasa, tag `hreflang`, canonical.
- Sitemap dan robots otomatis, Open Graph/Twitter card dengan gambar khusus.
- Structured data `Person` (nama, pekerjaan, tautan profil).
- Target kata kunci: nama Habib + peran (Data Analyst, UI/UX Designer, Web Developer).
- Daftarkan situs di Google Search Console.

### Event analytics

`contact_form_submit`, `contact_email_click`, `linkedin_click`, `github_click`, `cv_download` (dengan bahasa), `project_card_click` (dengan nama project), `filter_used`, `language_switch`, `role_lens_select`.

Event `contact_*` dan `*_click` ke kanal kontak dihitung sebagai metrik utama **kontak masuk**.

## 14. Link & Kanal yang Ditampilkan

- **Wajib:** email, LinkedIn, GitHub.
- **Direkomendasikan:** Kaggle atau Tableau Public (Data Analyst), Figma Community/Behance/Dribbble (UI/UX), serta profil sertifikasi (IBM SkillsBuild atau Credly).
- **Opsional:** WhatsApp (untuk klien freelance), Medium/blog sendiri, Instagram atau X jika dipakai untuk branding.

Prinsip: tampilkan hanya kanal yang aktif dan dirawat, maksimal sekitar 5–6 ikon agar fokus.

## 15. Rencana Kerja (Timeline & Milestone)

Tidak ada tenggat tetap dan jam kerja fleksibel, sehingga rencana berikut berupa **estimasi urutan**, bukan komitmen. Perkiraan total 6–8 minggu pada ritme fleksibel.

| Milestone | Perkiraan | Output |
| --- | --- | --- |
| **M0 — Discovery & audit** | Minggu 1 | Audit folder portofolio lama (apa yang dipakai ulang atau dibuang), analisis screenshot referensi, inventaris konten, moodboard |
| **M1 — Fondasi konten & desain** | Minggu 1–2 | Palet, font, logo/monogram, wireframe, draft bio dan copy ID/EN, template kartu project |
| **M2 — Desain high-fidelity** | Minggu 2–3 | Desain Figma desktop dan mobile semua halaman MVP |
| **M3 — Build MVP** | Minggu 3–5 | Setup repo, komponen dasar, halaman, i18n, form kontak, animasi, embed dashboard |
| **M4 — Konten final & QA** | Minggu 6 | Isi konten nyata, uji lintas perangkat, Lighthouse, aksesibilitas, SEO |
| **M5 — Launch** | Minggu 7 | Domain, deploy produksi, analytics aktif, Search Console |
| **M6 — Iterasi** | 4 minggu setelah launch | Baseline metrik, perbaikan, perencanaan Fase 2 |

## 16. Cara Kerja Habib + Codex

- Mulai dengan meminta Codex mengaudit folder portofolio lama dan merangkum struktur serta aset yang layak dipakai ulang.
- Buat repo baru dengan berkas `AGENTS.md` berisi stack, konvensi, struktur folder, dan standar kualitas (PRD ini menjadi konteks acuan).
- Pecah pekerjaan per milestone menjadi tugas kecil dengan kriteria selesai yang jelas; satu fitur per commit/branch.
- Setiap tugas ditinjau lewat preview deployment dan screenshot sebelum digabung.
- Pembagian peran: **Habib** memutuskan arah desain, konten, dan persetujuan akhir; **Codex** mengimplementasikan dan melakukan refaktor; **Claude** membantu penyusunan copy, review PRD, dan perencanaan.

## 17. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Konten terlambat tersedia | Launch tertunda | Siapkan template dan placeholder, kerjakan konten paralel dengan desain |
| Scope creep (animasi, fitur ekstra) | Waktu membengkak | Patuhi pemisahan MVP vs Fase 2; fitur Could hanya setelah MVP rilis |
| Meniru referensi terlalu dekat | Kesan tidak orisinal | Adaptasi prinsip, buat ilustrasi dan komponen sendiri |
| Performa turun karena animasi/gambar berat | Skor dan UX buruk | Budget performa, lazy loading, uji Lighthouse tiap milestone |
| Terjemahan EN kurang natural | Menurunkan kredibilitas | Review manual, hindari terjemahan mesin mentah |
| Spam pada form kontak | Pesan penting tenggelam | Turnstile/honeypot, rate limiting, validasi |
| Klaim tidak tervalidasi di konten | Merusak kredibilitas | Aturan “hanya fakta yang bisa dibuktikan” dan review sebelum publish |
| Link project eksternal mati | Kartu tidak berguna | Cek link berkala, simpan cadangan screenshot |

## 18. Acceptance Criteria (Definition of Done MVP)

1. Seluruh halaman MVP (Home, About, Projects, Resume, Contact, 404) tersedia dalam bahasa Indonesia dan Inggris.
2. Minimal 4 kartu project lengkap dengan link yang berfungsi, serta filter kategori bekerja.
3. Form kontak mengirim email ke Habib, menampilkan konfirmasi, dan lolos uji spam dasar.
4. Tombol download CV tersedia untuk kedua bahasa.
5. Tampilan nyaman di perangkat mobile, tablet, dan desktop.
6. Lighthouse mobile ≥ 90 pada Performance, Accessibility, Best Practices, dan SEO untuk halaman utama.
7. Metadata, sitemap, OG image, dan structured data aktif; situs terdaftar di Search Console.
8. Event analytics di bagian 13 tercatat dengan benar.
9. Situs berjalan di domain sendiri lewat Vercel dengan HTTPS.
10. Tidak ada klaim atau angka yang belum tervalidasi, dan Habib telah menyetujui seluruh konten.

## 19. Asumsi, Open Items & Langkah Berikutnya

### Asumsi

- Habib mengerjakan sendiri bersama Codex, tanpa tim tambahan.
- Biaya hanya untuk domain dan layanan gratis/berbayar ringan.
- Referensi Hermes dipakai sebagai inspirasi struktur dan nuansa, bukan untuk disalin.

### Open items (perlu keputusan Habib)

1. Pilihan tagline dan arah palet (biru elektrik atau gold/amber).
2. Nama domain.
3. Daftar akhir project untuk kartu dan kesediaan menampilkan project tim.
4. Kanal sosial tambahan yang ingin ditampilkan.
5. Apakah WhatsApp ditampilkan sebagai kanal kontak.

### Langkah berikutnya

1. Review dan setujui PRD ini (atau berikan revisi).
2. Kirim resume project dan CV terbaru agar draft konten bisa disusun.
3. Jalankan M0: audit folder lama bersama Codex dan kumpulkan screenshot referensi.
4. Lanjut ke moodboard dan style guide.
