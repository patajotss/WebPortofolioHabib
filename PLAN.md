# Rencana Portofolio Habib

## Iterasi PRD v2

### Keputusan Habib untuk iterasi satu halaman

Habib mengizinkan penggunaan desain Rafie dan meminta satu halaman per bahasa tanpa tab showcase. `/en` dan `/id` memuat Introduction, About, Experience, Skills, Projects, dan Contact. Sidebar dan dock memakai tautan bagian. URL lama dialihkan, filter proyek memakai pilihan tunggal, dan CV dapat diunduh dari toolbar atau Experience.

Perubahan ini memperbarui lingkup multi-halaman dan pemilih peran pada PRD v2. Katalog, CV, email, dan materi yang belum disetujui mengikuti aturan publikasi semula. Lacak interaksi yang tersedia, termasuk klik proyek, filter, CV, pergantian bahasa, dan kontak.

[PRD v2](<PRD v2 — Website Portofolio Pribadi Habib.md>) mengarahkan iterasi pada repo yang sudah ada. Urutan awal mengutamakan rekruter magang dan posisi awal karier, dengan ruang setara bagi tiga peran.

| Tugas | Kriteria penerimaan |
| --- | --- |
| Terapkan kerangka dan tema | Desktop memakai sidebar kaca, ponsel memakai dock berlabel dengan ruang aman, lima tautan punya keadaan aktif, dan CV serta bahasa tetap terjangkau. Tema putih-kobalt menjadi default. Preferensi gelap tetap tersimpan. |
| Hubungkan Home dengan katalog | Intro dan preview muncul bersebelahan di desktop serta berurutan di ponsel. Pemilih peran memperbarui karya dan skill terkait. Karya pilihan membuka kategori yang sesuai di Projects. |
| Terapkan gaya bersama dan uji alur | Projects, About, Resume, Contact, dan 404 mengikuti token yang sama. Kutipan tetap berbahasa Inggris di About. Uji rute, navigasi keyboard, preferensi tema, pemilih peran, filter, dan perpindahan bahasa. |
| Finalkan konten | Tinjau screenshot, kontribusi, tautan, CV final, dan izin publikasi. Isi sedikitnya empat proyek lengkap dengan minimal satu karya per kategori. |
| QA dan rilis | Penuhi kriteria §6 PRD v2, mulai dari build lokal hingga verifikasi layanan produksi setelah mendapat izin rilis. |

## Riwayat rencana v1

[PRD — Website Portofolio Pribadi Habib](<PRD — Website Portofolio Pribadi Habib.md>) menjadi acuan lingkup, prioritas, dan penerimaan. Perkiraan 6–8 minggu bersifat fleksibel. M6 dimulai setelah empat minggu data produksi. Fase 0 berhenti pada audit dan dokumentasi. Pekerjaan berikutnya menunggu `LANJUT` dari Habib.

Rujukan `AC-01` sampai `AC-10` mengikuti nomor kriteria MVP di §18 PRD. `FR` merujuk nomor kebutuhan fungsional di §8. Tugas discovery dan desain menghasilkan bahan review untuk kriteria tersebut. Kriteria implementasi diperiksa pada build, QA, dan rilis.

## M0 — Discovery & audit · Minggu 1

| Tugas | Kriteria penerimaan |
| --- | --- |
| M0.1 Catat kondisi workspace dan lingkungan | Versi Node.js, npm, dan Git dicatat. Kondisi awal folder baru tercatat. PRD dan file portofolio lama utuh. |
| M0.2 Inventaris portofolio lama | Catatan mengidentifikasi stack, struktur, font, gambar, CV, proyek, kandidat pakai ulang, dan masalah. Ada daftar materi yang membutuhkan persetujuan sebelum dipakai. (AC-02, AC-04, AC-10) |
| M0.3 Audit Hermes dari tangkapan layar | Catatan mencakup struktur, hierarki huruf, layout desktop dan layar sempit, serta interaksi yang diamati. Prinsip yang relevan tersedia untuk eksplorasi desain. (AC-05, AC-06) |
| M0.4 Inventaris konten dan moodboard awal | Semua bahan yang belum tersedia memiliki pasangan placeholder ID/EN. Moodboard memuat dua arah aksen, pendekatan tipografi, materi visual, dan hierarki bersama. Pilihan identitas masuk review Habib. (AC-01, AC-05, AC-10) |
| M0.5 Dokumentasikan aturan kerja dan urutan | `AGENTS.md` dan `PLAN.md` siap ditinjau. Seluruh AC §18 terpetakan ke tugas. Pertanyaan review fase berikutnya tercatat. |

### Catatan audit M0

- Lingkungan 3 Desember 2026 memakai Node `v24.15.0`, npm `11.12.1`, dan Git `2.51.0.windows.1`. Folder baru awalnya hanya berisi PRD dan belum menjadi repo Git.
- Folder lama adalah repo Git `main` dengan tiga file yang dilacak dan memiliki perubahan lokal, yaitu `index.html`, `style.css`, dan `script.js`. `resume.pdf` belum dilacak. `.venv` adalah lingkungan Python lokal di luar stack halaman.
- `index.html` memuat satu halaman berbahasa Inggris dengan navigasi jangkar, konfigurasi Tailwind CDN, dan tiga templat studi kasus tersembunyi. `style.css` memuat gaya dasar dan transisi. `script.js` menggunakan JavaScript vanilla untuk menu, reveal, parallax, kursor khusus, dan overlay proyek. Katalog proyek masih menyatu dengan markup.
- Terdapat tujuh elemen gambar dari empat URL gambar Unsplash. Aset proyek memakai foto stok. Inter dan Playfair Display dimuat dari Google Fonts. Tidak ditemukan file gambar, font lokal, thumbnail asli proyek, atau logo terpisah. Palet kode lama berisi ivory, ink, graphite, dan ash. Gold/amber tetap masuk sebagai arah eksplorasi dalam PRD §10.
- `resume.pdf` berisi dua halaman teks berbahasa Inggris tanpa penanda struktur aksesibilitas. HTML belum menautkan CV. Tinjau pendidikan, pengalaman, proyek, sertifikasi, skill, dan detail kontak sebagai bahan drafting sebelum mengadopsi bagian yang Habib setujui. Minta PDF final ID/EN untuk rilis.
- Judul proyek lama adalah OJSDef Platform, ClimateNow, dan PPemlan. OJSDef dan ClimateNow juga disebut sebagai kandidat di PRD §12. Tinjau dua kandidat ini dahulu dan ajukan PPemlan hanya jika Habib memasukkannya. Semua detail, peran, hasil, tautan, dan izin publikasi tetap menunggu konfirmasi.
- GitHub dan LinkedIn di HTML sesuai data Habib. Pola judul besar, hierarki kartu, dan susunan timeline dapat dipertimbangkan ulang. Tulis ulang bio, deskripsi proyek, dan interaksi dengan konten yang disetujui. Ganti gambar stok dengan thumbnail asli saat tersedia.
- Ada tiga kartu tanpa filter dan tanpa tautan proyek eksternal. Pemicu kartu memakai `onclick` pada `<article>` tanpa kontrol keyboard bawaan. Overlay tidak memiliki semantik dialog dan pengelolaan fokus. Menu tidak mengekspose `aria-expanded`. Reveal menyembunyikan konten sebelum JavaScript berjalan, dan animasi kursor, parallax serta smooth scroll tidak memeriksa reduced motion. Tautan `Next Project` memakai `href="#"`, yang diteruskan ke `querySelector` sebagai selector yang tidak valid. Foto dan font bergantung pada layanan eksternal. Form, unduhan CV, rute dwibahasa, dan metadata SEO sosial belum tersedia.

### Referensi Hermes Agent

- Urutan yang terlihat adalah navigasi, hero dan aksi instalasi, demo produk, kartu unduhan OS, grid fitur bernomor, FAQ, perbandingan paket, dan footer berkelompok.
- Pada viewport 1280 px, hero menempatkan judul dan CTA di kiri serta ilustrasi duotone di kanan. Judul memakai Oswald dengan hierarki sekitar 105 px untuk hero, 80 px untuk section, dan 46 px untuk judul kartu. Label kecil memakai kapital dan panel terminal memakai teks mono. Area biru elektrik berganti ke permukaan terang pada fitur dan FAQ.
- Fitur ditata tiga kolom per baris di desktop, dengan label, judul, teks singkat, dan ilustrasi. Pada layar sempit, konten hero dan kartu platform tersusun vertikal. Tab OS mengubah konten panel terminal dan FAQ membuka jawaban dalam akordeon. Panel terminal memiliki kontrol salin dan layar sempit memiliki menu ringkas.
- Terapkan kontras, rentang skala judul, kartu yang mudah dipindai, dan perubahan keadaan kontrol yang jelas. Untuk portofolio, ganti demonstrasi teknis dengan proyek, prototype, atau dashboard yang Habib setujui. [Hermes Agent oleh Nous Research](https://hermes-agent.nousresearch.com/)

### Moodboard awal untuk review

| Unsur | A · Biru elektrik | B · Amber |
| --- | --- | --- |
| Swatch eksplorasi | Latar biru-hitam `#101521`, teks dingin `#F2F5FC`, aksen `#7C9CFF` | Latar arang `#171614`, teks gading `#F6F0E5`, aksen `#F2BD64` |
| Nuansa | Tegas dan dekat dengan materi teknis seperti visualisasi, prototype, dan kode | Hangat dan editorial, dengan aksen untuk tindakan utama dan sorotan karya |
| Tipografi | Display sans tegas, body sans terbaca, dan mono untuk label teknis | Display serif editorial, body sans terbaca, dan mono untuk label teknis |
| Komposisi untuk diuji | Hero berbasis teks dan tiga lensa, lalu karya pilihan dengan cuplikan asli | Hero berbasis teks dan tiga lensa, lalu karya pilihan dengan pemisah dan ruang putih lebih luas |

Usulan untuk arah awal adalah **B · Amber**. Karakter editorial masih terhubung dengan versi lama, sementara warnanya memberi identitas yang berbeda dari Hermes. Uji kedua arah pada satu potongan Home dalam versi ID/EN dan tema terang maupun gelap. Pilih arah bersama Habib di M1 lalu tetapkan token dan pasangan warna yang lulus kontras. Gunakan nama peran dan ikon bersama aksen agar lensa tetap dapat dibedakan tanpa mengandalkan warna saja.

### Inventaris konten

| Materi | ID | EN |
| --- | --- | --- |
| Nama lengkap, tagline, dan bio | `TODO(Habib) — Konfirmasi nama lengkap, tagline, dan bio` | `TODO(Habib) — Confirm full name, tagline, and bio` |
| Foto, monogram, favicon, dan OG image | `TODO(Habib) — Sediakan foto dan setujui identitas visual` | `TODO(Habib) — Supply a portrait and approve visual identity` |
| Katalog proyek | `TODO(Habib) — Konfirmasi empat proyek atau lebih, peran, pendekatan, teknologi, tautan, thumbnail, dan izin publikasi` | `TODO(Habib) — Confirm at least four projects, roles, approaches, technologies, links, thumbnails, and publication permissions` |
| Dashboard | `TODO(Habib) — Berikan tautan publik atau bahan grafik yang boleh ditampilkan` | `TODO(Habib) — Provide a public link or data approved for a chart` |
| Resume, skill, dan sertifikasi | `TODO(Habib) — Sediakan CV ID/EN, timeline, daftar skill, dan tautan verifikasi` | `TODO(Habib) — Supply ID/EN CVs, timeline, skills, and verification links` |
| Kontak dan kanal tambahan | `TODO(Habib) — Konfirmasi email publik, waktu respons, dan kanal tambahan` | `TODO(Habib) — Confirm public email, response time, and additional channels` |
| Domain | `TODO(Habib) — Pilih nama domain` | `TODO(Habib) — Choose the domain name` |

### Keputusan untuk review Habib

- **Tagline dan palet.** Pilih opsi PRD “Data, desain, dan kode dalam satu cerita”, “Dari insight sampai interface”, atau “Menganalisis, merancang, membangun”. Usulan awal opsi ketiga karena ketiga peran terbaca langsung. Untuk palet, bandingkan biru elektrik dan amber dengan usulan awal amber.
- **Isi proyek.** Pilih sedikitnya empat proyek dari kandidat PRD atau kirim daftar terbaru. Usulan mulai dari OJSDef dan ClimateNow untuk review karena memiliki bahan awal di kedua sumber. Konfirmasi kredit, izin publikasi, dan batas materi tiap proyek tim.
- **CV dan identitas.** Pilih mengirim dua PDF final atau menyusun versi ID/EN dari satu CV terbaru yang telah ditinjau. Usulan pakai satu sumber timeline. Kirim nama lengkap, foto, bio, daftar skill, dan sertifikasi yang ingin ditampilkan.
- **Kanal kontak.** Tentukan email yang boleh ditampilkan dan apakah WhatsApp, profil karya, atau kanal tambahan masuk rilis. Usulan mulai dengan email, LinkedIn, dan GitHub, lalu tambahkan profil karya aktif jika ada. Usulan tunda WhatsApp sampai tersedia kanal khusus untuk publik.
- **Form dan dashboard.** Usulan Resend, Turnstile, dan rate limit yang konsisten antar-instance. Honeypot dan rate limit menjadi opsi jika menghindari widget eksternal. Untuk proyek data, utamakan dashboard publik yang sudah ada. Grafik custom dapat dipilih jika Habib menyediakan data yang boleh ditayangkan.
- **Domain dan rilis.** Pilih domain berbasis nama dengan `.com`, `.dev`, atau `.id`. Usulan meninjau `.com` dan `.id` lebih dahulu setelah ada kandidat nama. Koordinasikan akses GitHub, Vercel, email, dan Search Console beserta izin push/deploy pada milestone yang membutuhkannya.

## M1 — Fondasi konten & desain · Minggu 1–2

| Tugas | Kriteria penerimaan |
| --- | --- |
| M1.1 Pilih tagline, arah warna, dan tipografi | Dua opsi moodboard dibandingkan dengan copy ID/EN. Habib menyetujui arah. Style guide memuat palet tema gelap/terang, pasangan font, skala type/spacing, token, dan pasangan warna yang memenuhi WCAG 2.2 AA. (AC-05, AC-06, AC-10) |
| M1.2 Eksplor monogram dan favicon | Monogram orisinal dapat dibaca pada ukuran kecil dan berfungsi pada kedua tema. Habib memilih kandidat. (AC-05, AC-10) |
| M1.3 Petakan wireframe seluruh MVP | Home, About, Projects, Resume, Contact, dan 404 punya alur desktop/mobile. Terlihat cara menemukan proyek, berganti bahasa, mengunduh CV, dan menghubungi Habib. (AC-01–AC-05) |
| M1.4 Siapkan draft copy ID/EN | Headline, bio, CTA, pendidikan, label navigasi, serta status form punya versi ID/EN. Fakta di luar data yang diberikan memakai `TODO(Habib)`. (AC-01, AC-03, AC-10) |
| M1.5 Siapkan template kartu dan timeline | Template kartu memuat judul, peran, ringkasan, kategori, teknologi, tautan eksternal, dan thumbnail. Inventaris memetakan minimal empat slot dan tiga lensa. Timeline bersumber dari CV yang akan disetujui. (AC-02, AC-04, AC-10) |

## M2 — Desain high-fidelity · Minggu 2–3

| Tugas | Kriteria penerimaan |
| --- | --- |
| M2.1 Desain kerangka bersama di Figma | Navigasi desktop dan mobile, pemilih bahasa/tema, footer, dan komponen bersama memiliki state interaksi dan fokus. Desain diuji dengan teks ID dan EN. (AC-01, AC-05, AC-06) |
| M2.2 Desain Home dan Projects | Figma desktop/mobile menampilkan hero dengan dua CTA, tiga lensa, 3–4 featured projects, filter, kartu, state kosong, dan ruang dashboard. Konten dapat dipindai di viewport sempit. (AC-01, AC-02, AC-05) |
| M2.3 Desain About dan Resume | Figma desktop/mobile menampilkan cerita, foto, pendidikan, skill per peran, sertifikasi jika tersedia, timeline, dan unduhan CV ID/EN. (AC-01, AC-04, AC-05, AC-10) |
| M2.4 Desain Contact dan 404 | Figma desktop/mobile mencakup form dan kontak langsung, state validasi/pengiriman/hasil serta alur kembali dari 404. (AC-01, AC-03, AC-05) |
| M2.5 Finalkan aset dan handoff | Aset OG, monogram, favicon, serta pedoman motion dan reduced motion siap dipakai. Desain dan state seluruh halaman MVP ditinjau Habib. (AC-05–AC-07, AC-10) |

## M3 — Build MVP · Minggu 3–5

| Tugas | Kriteria penerimaan |
| --- | --- |
| M3.1 Inisialisasi repo dan aplikasi | Repo baru berisi fondasi Next.js App Router, TypeScript strict, Tailwind, README, lockfile, `.env.example` tanpa rahasia, serta skrip `lint`, `typecheck`, dan `build` yang lulus. Versi paket diperiksa dengan `npm view <paket> version`. (AC-06, AC-09) |
| M3.2 Implementasikan i18n dan 404 | Home, About, Projects, Resume, Contact, dan 404 dapat dicapai di `/id` dan `/en`. Bahasa berganti ke halaman yang setara, preferensi tersimpan, dan dokumen memakai `lang` sesuai locale. URL yang tidak dikenal menghasilkan 404 dengan tautan kembali. (FR-02, FR-06, AC-01) |
| M3.3 Bangun kerangka, tema, dan motion | Navigasi sticky, menu mobile, footer sosial, dan CTA kontak berfungsi dengan keyboard. Tema gelap menjadi default, toggle terang dapat digunakan, dan motion mengikuti reduced motion. (FR-01, FR-03–FR-05, AC-01, AC-05, AC-06) |
| M3.4 Bangun Home | Hero punya dua CTA, tiga lensa memperbarui sorotan proyek dan skill, 3–4 karya pilihan tampil, dan CTA kontak tersedia di akhir. Perubahan state dapat dipahami dengan keyboard dan pembaca layar. (FR-07–FR-11, AC-01, AC-02, AC-05) |
| M3.5 Bangun katalog Projects | Kartu memakai satu sumber data bertipe dan versi teks ID/EN. Filter Semua/Data Analyst/UI/UX/Web bekerja, termasuk state tanpa hasil. Kartu menampilkan tautan eksternal yang tersedia. (FR-12, FR-13, FR-15, AC-01, AC-02) |
| M3.6 Integrasikan dashboard | Dashboard yang disetujui punya label, fallback berupa tautan atau ringkasan, dan pemuatan tertunda. Verifikasi pada layar sempit dan jaringan lambat. Pakai placeholder ID/EN selama materi belum tersedia. (FR-14, AC-02, AC-05, AC-06) |
| M3.7 Bangun About dan Resume | Cerita, foto, pendidikan, skill per peran, sertifikasi dengan verifikasi bila tersedia, dan timeline punya state ID/EN. Kontrol unduhan siap melayani PDF kedua bahasa ketika disetujui. (FR-17–FR-21, AC-01, AC-04, AC-10) |
| M3.8 Implementasikan form dan kontak langsung | Nama, email, topik, dan pesan divalidasi di server. Resend mengirim ke alamat yang dikonfigurasi. Anti-spam dan rate limiting bekerja. Form menampilkan status sukses/gagal dalam ID/EN. Kanal langsung tersedia jika data sudah disetujui. (FR-22–FR-24, AC-01, AC-03) |
| M3.9 Implementasikan SEO | Metadata unik, canonical, `hreflang`, OG/Twitter card, robots, sitemap, dan `Person` disiapkan. Metadata preview menggunakan fakta yang disetujui atau placeholder. (FR-27, AC-07, AC-10) |
| M3.10 Instrumentasikan event | Seluruh event §13 didefinisikan dengan payload minimal tanpa data pribadi. `cv_download` menyertakan bahasa dan `project_card_click` menyertakan nama proyek. Form hanya mencatat sukses setelah pengiriman diterima. (FR-26, AC-08) |

## M4 — Konten final & QA · Minggu 6

| Tugas | Kriteria penerimaan |
| --- | --- |
| M4.1 Finalkan copy, tautan, dan visual | Habib menyetujui konten ID/EN, gambar, fakta, dan kredit tim. Minimal empat kartu lengkap dengan tautan yang terbuka. Featured projects konsisten dengan katalog. Setiap kategori memiliki konten yang disetujui. (AC-01, AC-02, AC-10) |
| M4.2 Verifikasi unduhan CV | PDF ID dan EN yang benar dapat diunduh, dibuka, dan dibaca. Isi keduanya konsisten dengan timeline Resume yang disetujui. (AC-04, AC-10) |
| M4.3 Uji form end-to-end dan spam dasar | Submit valid mencapai email Habib dengan status sukses. Input tidak valid, anti-spam, dan batas laju diuji. Gagal kirim menampilkan pesan yang jelas dan pengguna dapat mencoba kembali. Klik kanal kontak berfungsi. (AC-03) |
| M4.4 Uji perangkat, browser, dan aksesibilitas | Halaman dan kontrol diuji pada 360–1920 px dengan fokus pada mobile, tablet, dan desktop serta dua versi terbaru Chrome, Edge, Safari, dan Firefox. Periksa manual keyboard, fokus, kontras, label, alt text, zoom, pesan form, dan reduced motion terhadap WCAG 2.2 AA. (AC-01, AC-05, AC-06) |
| M4.5 Ukur performa dan kualitas build | Lint, typecheck, dan build lulus. Home ID/EN mencapai ≥ 90 di keempat kategori Lighthouse mobile. Catat LCP, CLS, dan INP bila data interaksi tersedia, dengan tindak lanjut pengukuran data pengguna di M6. (AC-06) |
| M4.6 Uji SEO dan analytics | Periksa output metadata, canonical, `hreflang`, OG, robots, sitemap, dan structured data. Uji semua event §13, payload yang diwajibkan, dan pencegahan hit ganda pada aksi tunggal. (AC-07, AC-08) |
| M4.7 Review kandidat rilis | Seluruh halaman dan state inti punya screenshot QA. Reviewer memeriksa build kandidat, konten, form, dan tautan. Habib menyetujui seluruh konten sebelum rilis. (AC-01–AC-08, AC-10) |

## M5 — Launch · Minggu 7

| Tugas | Kriteria penerimaan |
| --- | --- |
| M5.1 Hubungkan repo dan siapkan lingkungan | Setelah izin push/deploy tersedia, GitHub dan Vercel terhubung. Preview branch dan produksi memakai konfigurasi sesuai lingkungan. Rahasia berada di environment variable sisi server. (AC-03, AC-09) |
| M5.2 Pasang domain dan aktifkan produksi | Setelah persetujuan rilis, domain pilihan mengarah ke Vercel dengan HTTPS. URL akar, locale, 404, kontak, dan aset lolos uji fungsi dasar dari domain publik. (AC-01, AC-03, AC-04, AC-09) |
| M5.3 Selesaikan SEO produksi | Verifikasi properti domain di Search Console dan kirim sitemap. Periksa metadata, sitemap, robots, canonical, OG image, dan structured data pada domain final. (AC-07) |
| M5.4 Aktifkan dan verifikasi pengukuran | Vercel Web Analytics dan Speed Insights aktif. Event §13 yang terverifikasi mencakup `contact_form_submit`, `contact_email_click`, `linkedin_click`, `github_click`, `cv_download`, `project_card_click`, `filter_used`, `language_switch`, dan `role_lens_select`. Catat tanggal awal baseline. (AC-08) |

## M6 — Iterasi · Empat minggu setelah launch

| Tugas | Kriteria penerimaan |
| --- | --- |
| M6.1 Rekap baseline empat minggu | Catat kontak masuk dan rasio kontak per pengunjung unik, CTR kartu per proyek, dan klik unduh CV per bahasa. Rekap form sukses serta klik kanal kontak tanpa menyertakan isi form. Usulkan target kontak berdasarkan data yang tersedia. (AC-08, AC-10) |
| M6.2 Perbaiki temuan produksi | Prioritaskan masalah dari form, link, indeksasi, analytics, aksesibilitas, dan performa. Cek LCP < 2,5 detik, CLS < 0,1, serta INP < 200 ms pada data yang tersedia dan tandai metrik yang datanya belum cukup. Setiap perbaikan punya bukti verifikasi. (AC-02, AC-03, AC-06–AC-08) |
| M6.3 Susun backlog Fase 2 | Urutkan Blog/Notes MDX, testimonial yang tersedia, command palette, layanan freelance, dan fitur Could sesuai data serta keputusan Habib. Implementasi mengikuti persetujuan lingkup. (AC-08, AC-10) |

## Gerbang selesai MVP

| §18 PRD | Bukti penerimaan |
| --- | --- |
| AC-01 Halaman MVP dwibahasa | Daftar enam halaman beserta URL dan hasil uji navigasi ID/EN (M3.2, M4.4, M5.2) |
| AC-02 Minimal empat kartu proyek lengkap | Daftar kartu dan tautan berfungsi, hasil uji semua filter (M3.5, M4.1) |
| AC-03 Form mengirim email, memberi konfirmasi, dan lolos spam dasar | Bukti email diterima dan catatan uji sukses/gagal, spam, serta batas laju (M4.3) |
| AC-04 CV ID/EN | Bukti unduh dan pembukaan masing-masing PDF (M4.2, M5.2) |
| AC-05 Mobile, tablet, desktop | Matriks viewport/browser dan screenshot (M4.4, M4.7) |
| AC-06 Lighthouse mobile ≥ 90 di empat kategori | Laporan Home ID/EN dan hasil lint, typecheck, build (M4.5) |
| AC-07 SEO dan Search Console | Pemeriksaan metadata, sitemap, OG image, structured data, dan properti domain (M4.6, M5.3) |
| AC-08 Event analytics §13 | Daftar event, payload, dan bukti rekam di produksi (M4.6, M5.4) |
| AC-09 Domain sendiri di Vercel dengan HTTPS | URL kanonik produksi di Vercel dengan HTTPS yang valid (M5.2) |
| AC-10 Fakta tervalidasi dan konten disetujui | Persetujuan Habib atas seluruh konten dan bukti untuk klaim yang diterbitkan (M4.1, M4.7) |
