# PRD v2 — Website Portofolio Pribadi Habib

Draf untuk persetujuan Habib · 7 Desember 2026

Draf ini mengusulkan arah produk dan desain untuk iterasi berikutnya. [PRD v1](<PRD — Website Portofolio Pribadi Habib.md>) memuat keputusan sebelumnya. Setelah Habib menyetujui v2, selaraskan `PLAN.md` dan `AGENTS.md` sebelum memulai implementasi.

## 1. Tujuan produk

Pengunjung harus bisa mengenal Habib, melihat contoh pekerjaannya, lalu memutuskan apakah perlu membuka CV atau menghubunginya. Home memperkenalkan Habib sebagai mahasiswa Sistem Informasi Universitas Brawijaya dengan karya di bidang Data Analysis, UI/UX Design, dan Web Development. Klaim tentang kemampuan didukung oleh kontribusi yang dijelaskan pada proyek terkait.

Saat review desain, uji tiga langkah berikut dari sudut pandang pengunjung.

1. Dalam lima detik, pengunjung dapat menyebut siapa Habib dan bidang yang ditampilkan.
2. Dalam 30 detik, pengunjung dapat menemukan proyek yang relevan dan memahami kontribusi Habib.
3. Pengunjung dapat mencapai Resume atau Contact langsung dari navigasi, termasuk dari halaman Projects.

### Pengunjung yang dilayani

| Pengunjung | Tugas utama |
| --- | --- |
| Rekruter atau penyeleksi magang | Mengenali bidang yang sesuai, melihat pendidikan, membuka CV, dan tahu cara menghubungi Habib. |
| Perekrut teknis | Menemukan proyek yang relevan, membaca kontribusi Habib, dan membuka kode, dashboard, prototipe, atau demo. |
| Calon kolaborator | Menilai contoh pekerjaan yang relevan dan membuka kanal kontak. |

Usulan untuk review adalah memprioritaskan **rekruter magang dan posisi awal karier** pada layar pertama. Pengunjung teknis memperoleh detail melalui Projects. Ketiga peran memiliki tempat di Home dan satu jalur yang sama mudahnya menuju karya masing-masing. Karya yang masuk pertama kali mengikuti kesiapan preview dan bukti kontribusi.

## 2. Lingkup MVP

| Halaman | Kebutuhan inti |
| --- | --- |
| **Home** | Nama, tiga peran, konteks pendidikan singkat, tombol **View Projects** dan **Contact**, panel proyek unggulan, pemilih peran, 3–4 karya pilihan, dan CTA penutup. |
| **Projects** | Filter Semua/Data/UI/UX/Web, kartu yang menunjukkan kontribusi Habib, serta tautan yang relevan. Embed dashboard opsional jika ada bahan publik yang disetujui. |
| **About** | Bio singkat, foto, skill per peran, sertifikasi berverifikasi jika tersedia, dan kutipan bahasa Inggris dengan atribusi. Posisi kutipan di About mengikuti usulan wireframe. |
| **Resume** | Timeline pendidikan dan pengalaman, serta unduhan CV PDF untuk EN dan ID. |
| **Contact** | Form nama, email, topik, dan pesan. Sediakan email publik, LinkedIn, dan GitHub sebagai jalur langsung. |
| **404** | Pesan singkat dan tautan kembali ke Home dalam bahasa yang sesuai. |

Bahasa Inggris menjadi default, dan bahasa Indonesia tersedia melalui `/id`. Kedua versi punya rute, navigasi, konten, status form, dan metadata yang setara. Pemilih bahasa membuka halaman yang sama dalam bahasa tujuan dan menyimpan preferensi pengguna.

Blog, testimonial, layanan freelance, command palette, dan pencarian global masuk backlog pascarilis. Akun pengunjung, e-commerce, aplikasi mobile native, CMS berbasis server, dan halaman studi kasus per proyek berada di luar MVP.

## 3. Desain dan interaksi

### Navigasi dan material kaca

- **Di desktop**, gunakan sidebar kaca yang tetap terjangkau saat menggulir. Tampilkan Home, Projects, About, Resume, dan Contact dengan ikon, label, dan penanda halaman aktif. Sediakan pemilih bahasa dan akses singkat ke CV di area utilitas.
- **Di ponsel**, tempatkan kelima tujuan pada dock bawah berlabel. Sisakan ruang untuk dock dan safe area perangkat agar tautan, tombol, dan fokus keyboard tetap terlihat. Pada ukuran menengah, pilih layout berdasarkan ruang yang dibutuhkan konten dan navigasi.
- **Tema terang** menjadi default. Palet wireframe memakai dasar putih `#FFFFFF`, permukaan sekunder abu kebiruan `#F4F7FC`, dan aksen kobalt `#1D4ED8`. Gunakan kobalt untuk CTA utama, tautan, dan penanda aktif. Gunakan kaca pada navigasi dan pemilih peran, dengan fallback permukaan solid yang terbaca. Sediakan pilihan tema gelap melalui kontrol yang sudah ada dan simpan preferensi pengguna.
- **Heading sans** yang tegas dan teks isi yang nyaman dibaca pada 360 px membentuk hierarki. Gunakan mono untuk informasi teknis bila diperlukan. Transisi pilihan peran singkat dan mengikuti `prefers-reduced-motion`.

Situs Rafie menjadi referensi untuk peralihan sidebar ke dock dan pergantian isi panel. Glisse menjadi referensi perilaku kaca. Komposisi, komponen, copy, gambar, dan identitas visual menggunakan materi orisinal untuk Habib. Wireframe terang menjadi bahan review untuk enam layar MVP dalam susunan desktop dan ponsel. [Portofolio Rafie](https://www.rafiehabibi.my.id/) · [Glisse](https://github.com/0kzh/glisse)

### Alur Home ke proyek

1. Desktop menempatkan intro dan preview berdampingan. Di ponsel, preview tampil segera setelah tombol **View Projects** dan **Contact**.
2. Kontrol **Data / UI/UX / Web** mengganti preview serta ringkasan kontribusi dan skill yang relevan tanpa mengubah halaman. Fokus tetap pada kontrol dan pembaca layar mendapat pembaruan yang ringkas.
3. **View Projects** membuka katalog lengkap. Pilihan karya pada **Selected Work** dapat membuka Projects pada kategori yang relevan. Pengunjung dapat beralih kembali ke semua kategori.
4. Kartu Projects menampilkan thumbnail, judul, peran atau kontribusi Habib, ringkasan masalah dan pendekatan, kategori, perangkat yang dipakai, serta tautan utama yang sesuai, misalnya **View Dashboard**, **Open Figma**, atau **View Code**. Tautan tambahan muncul saat relevan dan telah diverifikasi.

## 4. Konten dan persetujuan publikasi

CV yang Habib kirim, portofolio lama, dan daftar pada v1 menjadi bahan untuk menyusun konten. Konfirmasi fakta, cakupan kontribusi, izin publikasi proyek tim, dan tautan sebelum rilis. Target katalog adalah **minimal empat kartu lengkap**, dengan sedikitnya satu proyek di setiap kategori. Home mengambil 3–4 karya dari katalog yang sama.

Kandidat untuk review meliputi COVID-19 Risk Analysis, OJSDef, dan ClimateNow. COVID-19 Risk Analysis hanya mengisi contoh panel awal di wireframe. Pilih karya unggulan setelah thumbnail, kontribusi, dan tautannya tersedia. Pemilihan proyek UI/UX masih terbuka.

| Materi | Draf ID | Draf EN |
| --- | --- | --- |
| Identitas | `TODO(Habib) — Setujui nama tampilan, bio, foto, dan monogram.` | `TODO(Habib) — Approve the display name, bio, portrait, and monogram.` |
| Katalog | `TODO(Habib) — Konfirmasi judul, kategori, kontribusi, tautan, screenshot, dan izin tiap proyek.` | `TODO(Habib) — Confirm each project’s title, category, contribution, link, screenshot, and publication permission.` |
| Resume | `TODO(Habib) — Setujui isi timeline, daftar skill, sertifikasi, dan PDF CV final per bahasa.` | `TODO(Habib) — Approve the timeline, skills, certifications, and final CV PDF for each language.` |
| Kontak | `TODO(Habib) — Konfirmasi email publik dan alamat penerima form.` | `TODO(Habib) — Confirm the public email and contact form recipient.` |
| Rilis | `TODO(Habib) — Pilih domain dan setujui materi pratinjau sosial.` | `TODO(Habib) — Choose the domain and approve the social preview assets.` |

Untuk draf, gunakan nama panggilan Habib, status mahasiswa Sistem Informasi di Fakultas Ilmu Komputer Universitas Brawijaya, ketiga peran, GitHub `Patajotss`, dan LinkedIn `muhammadhabib21`. Salinan draf menandai kekosongan di kedua bahasa. Sebelum rilis, lengkapi konten yang wajib dan sembunyikan bidang opsional yang bahannya belum tersedia.

## 5. Fondasi teknis dan pengukuran

- **Repo saat ini** sudah memakai Next.js App Router, TypeScript, Tailwind, dan next-intl. Repo juga memiliki rute halaman, Route Handler kontak, SEO, analytics, serta berkas PDF untuk EN dan placeholder untuk ID. Katalog masih berisi slot tanpa thumbnail dan tautan proyek. Uji fitur dan tinjau kontennya sebelum rilis.
- **Implementasi usulan** memakai repo dan katalog bertipe yang ada. Mulai dengan CSS dan token desain untuk efek kaca. Pertimbangkan dependensi kaca tambahan jika review menemukan perilaku yang perlu dicapai dan uji browser serta performa mendukungnya.
- **Form kontak** memakai validasi server, Resend, anti-spam, rate limit, dan pesan sukses/gagal ID/EN. Simpan rahasia di environment variable. Saat konfigurasi email kosong, tampilkan status yang jelas dan arahkan ke kanal langsung yang tersedia.
- **SEO** mencakup metadata per halaman dan bahasa, canonical, `hreflang`, sitemap, robots, OG/Twitter, serta JSON-LD `Person` dengan fakta yang disetujui. Verifikasi domain produksi di Search Console.
- **Pengukuran** menggunakan Vercel Web Analytics dan Speed Insights. Uji `contact_form_submit`, `contact_email_click`, `linkedin_click`, `github_click`, `cv_download`, `project_card_click`, `filter_used`, `language_switch`, dan `role_lens_select`. Sertakan bahasa pada event CV dan nama proyek pada klik proyek. Jaga isi form dan data pribadi di luar payload.
- **Metrik utama** mencakup form yang berhasil terkirim serta klik email dan LinkedIn. Lacak klik GitHub, klik proyek, dan unduhan CV sebagai indikator eksplorasi. Ambil baseline empat minggu pertama setelah rilis sebelum menetapkan target.

## 6. Kriteria penerimaan

1. Home, Projects, About, Resume, Contact, dan 404 tersedia lewat `/en` dan `/id`. Kunjungan awal memakai EN. Pergantian bahasa mempertahankan halaman dan pilihan pengguna.
2. Home menampilkan dua CTA, preview proyek, dan pemilih tiga peran yang memperbarui isi secara benar. Coba alur identifikasi dan penemuan proyek di bagian 1 pada prototipe desktop dan ponsel.
3. Projects memiliki minimal empat kartu yang disetujui, setiap kategori terwakili, filter bekerja, dan tautan bisa dibuka. CV EN dan ID dapat diunduh dan dibuka. Habib menyetujui isi dan visual yang diterbitkan.
4. Tema terang muncul sebagai default pada kunjungan baru. Navigasi desktop dan dock mobile menunjukkan halaman aktif. Uji layout dari 360 sampai 1920 px, dua versi terbaru Chrome, Edge, Safari, dan Firefox, serta kondisi tanpa dukungan blur. Target WCAG 2.2 AA meliputi kontras, fokus terlihat dan tidak tertutup dock, label, keyboard, teks alternatif, dan reduced motion.
5. Form valid mengirim email dan memberi konfirmasi. Uji validasi, spam dasar, rate limit, kegagalan layanan, dan konfigurasi kosong. Verifikasi tautan kontak yang disetujui.
6. `npm run lint`, `npm run typecheck`, dan `npm run build` lulus. Home EN dan ID memperoleh ≥ 90 pada Performance, Accessibility, Best Practices, dan SEO di Lighthouse mobile. Target produksi LCP < 2,5 detik, CLS < 0,1, dan INP < 200 ms saat data tersedia.
7. Metadata dan analytics lolos pengecekan. Rilis Vercel dengan domain sendiri dan HTTPS dilakukan setelah persetujuan Habib. Setelah rilis, verifikasi Search Console, sitemap, dan event produksi.

## 7. Urutan pengerjaan dan keputusan review

| Tahap | Hasil sebelum lanjut |
| --- | --- |
| Arah produk | Habib menyetujui audiens utama, posisi tiga peran, dan prioritas aksi Home. |
| Desain dan konten | Review wireframe terang untuk enam layar. Kunci proyek pembuka, aset, copy, dan sistem visual. Perdalam desain desktop/mobile dan state penting sebelum handoff. |
| Implementasi pada repo yang ada | Selaraskan dokumen kerja, lalu terapkan navigasi, tema, Home, dan pola komponen pada halaman lain. Isi proyek dan CV dari materi yang disetujui. |
| QA dan rilis | Selesaikan kriteria bagian 6, tinjau kandidat rilis bersama Habib, dan siapkan layanan produksi setelah mendapat izin. |
| Evaluasi | Rekap baseline empat minggu dan prioritaskan perbaikan dari perilaku pengunjung serta temuan QA. |

Putuskan dulu **siapa pengunjung utama yang ingin diyakinkan**. Pilihannya rekruter magang dan posisi awal karier (usulan), penilai teknis, atau calon klien/kolaborator. Pilihan ini menentukan urutan bukti dan CTA. Setelah itu, review proyek pembuka dan kesiapan asetnya. Implementasi dimulai setelah Habib menyetujui arah dan memberi instruksi lanjut.
