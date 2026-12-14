# Arham Athillah: Arah Desain Portofolio Editorial Cerah

Reading this as: website portofolio pribadi untuk perekrut magang dan klien proyek web/desain, dengan bahasa visual studio editorial modern yang cerah dan hangat, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Prinsip Alur (Runtut Tanpa Putus)
Halaman mengalir vertikal dari atas ke bawah pada satu kanvas terang hangat (`#fff8f0` ke `#ffffff`), dihubungkan oleh garis ritme halus dan transisi scroll yang tidak memutus perhatian pembaca:

1. **Navbar Editorial**: Logo nama `Arham.`, 5 tautan ke bagian nyata (`Karya`, `Tentang`, `Keahlian`, `Pengalaman`, `Sertifikat`), tombol jeda animasi, dan tombol utama `Hubungi saya`.
2. **Hero Split + Kolase Geometris Kinetik**: Judul singkat di kiri, kolase bentuk organik cerah di kanan yang membingkai foto asli Arham (`public/arham.jpg`, fokus wajah) dan bereaksi lembut terhadap scroll.
3. **Karya Pilihan (Panel Ekspansi Interaktif)**: 5 proyek nyata dari `src/data.ts` tersusun sebagai panel warna vertikal yang melebar halus saat dipilih/di-hover di desktop (dan akordeon rapi di mobile).
4. **Tentang Saya (Pita Kinetik + Studio Dossier)**: Pita tipografi GSAP yang merespons kecepatan scroll, dilanjutkan kartu potret editorial dengan bukaan `clip-path` + garis `DrawSVGPlugin`, dipasangkan switcher 3 tab (`Cara Kerja`, `Fokus Kini`, `Latar Belakang`) memakai GSAP `Flip` dan `ScrambleTextPlugin`, serta 3 fakta nyata (`05`, `04`, `~2 th`).
5. **Keahlian (Matriks Disiplin Interaktif)**: Tab 4 disiplin (`Frontend`, `Backend`, `Design Bard`, `Tinkerer`) di kiri dengan animasi spring (Anime.js), berpasangan dengan rincian peran nyata di kanan.
6. **Pengalaman & Sertifikat**: Garis waktu pengalaman yang tergambar sesuai scroll, mengalir langsung ke rak sertifikat berbingkai dengan placeholder jujur untuk `public/certs/*.webp`.
7. **Banner Kontak Espresso + Footer Ringkas**: Blok gelap kontras tinggi (`#3d2016`) dengan bentuk geometris hangat dan tombol aksi utama, ditutup footer terang satu baris.

## Alasan Setiap Keputusan (R-31)
- **Palet (R-01, R-29)**: Kanvas krem hangat (`#fff8f0` / `#ffffff`) dengan tinta espresso (`#2b1b14`) agar cerah, ramah, dan tidak steril. 3 warna studio inti (terakota `#e86b3a`, hijau botanikal `#2f9e66`, espresso `#3d2016`) + 1 aksen interaktif utama (marigold `#f5c13d`). Semua kombinasi teks mematuhi kontras WCAG AA (>= 4.5:1).
- **Tipografi (R-06)**: `Bricolage Grotesque` untuk judul karena karakter geometrisnya hangat dan modern; `Plus Jakarta Sans` untuk teks isi agar tajam dan nyaman dibaca panjang.
- **Animasi (R-19, R-39)**: GSAP (`ScrollTrigger`, `SplitText`) menangani ritme scroll, penerangan teks manifesto, dan paralaks kolase; Anime.js menangani pegas interaktif kartu, perpindahan tab keahlian, dan gerak bentuk kolase. Semua animasi punya tombol `Jeda animasi` dan berhenti otomatis di `prefers-reduced-motion: reduce`.
- **Komposisi & Kartu (R-05, R-14)**: Tidak mengulang satu pola grid. Hero asimetris, proyek berupa panel ekspansi horizontal, manifesto berupa tipografi penuh, keahlian berupa split tab interaktif, pengalaman berupa garis waktu vertikal, kontak berupa banner kontras gelap.
- **Radius, Shadow, Glass (R-10, R-11, R-12, R-13)**: Radius bervariasi sesuai fungsi (pill untuk tombol utama, `24px` untuk panel karya dan banner, `12px` untuk kartu kecil, `8px` untuk chip teknologi). Nol glassmorphism dan nol neon glow.

## Status Aset & Data
Semua aset utama sudah terisi dengan data asli:
- Foto profil: `public/arham.jpg`.
- Screenshot 5 proyek: `public/projects/*.png` (`ecohabbit.png`, `smartwaterfilter.png`, `lokara.png`, `math-quest.png`, `deen.png`).
- 5 sertifikat pilihan di `public/certs/*.png` + arsip lengkap Dicoding by DBS Foundation di `certDriveUrl` (`src/data.ts`).
- Pengalaman dan kontak (`contact.email` & `contact.github`) di `src/data.ts`.
