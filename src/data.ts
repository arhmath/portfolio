// Edit data di sini. Gambar project: taruh di public/projects/, sertifikat di public/certs/.
export const projects = [
  {
    title: "EcoHabbit", sub: "Aplikasi untuk membiasakan hidup sehat", done: false, link: "https://staging.ecohabbit.web.id", img: "/projects/ecohabbit.png",
    desc: "Aplikasi yang mengajak untuk hidup lebih sehat, dengan fitur mengerjakan challange dan mendapatkan reward berupa poin yang akan ditukarkan dengan voucher",
    stack: ["React", "Vite", "Laravel", "Docker", "Github", "PostgreSQL", "Proxmox VE"]
  },
  {
    title: "Smart Water Filter", sub: "IoT kualitas air: TDS & suhu", done: true, link: "", img: "/projects/smartwaterfilter.png",
    desc: "Sistem IoT dengan sensor TDS Meter, suhu, dan ultrasonik (HC-SR04) untuk mendeteksi kualitas air.",
    stack: ["Python", "GitHub", "Tkinter", "Blynk"]
  },
  {
    title: "Lokara", sub: "Pelaporan fasilitas publik Kota Palu", done: false, link: "https://lokara.web.id", img: "/projects/lokara.png",
    desc: "Warga melaporkan jalan berlubang, lampu jalan mati, dan masalah fasilitas kota lainnya.",
    stack: ["React", "Vite", "Supabase", "Three.js", "Python", "Vercel"]
  },
  {
    title: "MathQuest", sub: "Gamified adaptive learning", done: true, link: "https://mathquest-rose.vercel.app/", img: "/projects/math-quest.png",
    desc: "Belajar matematika jadi petualangan interaktif, inklusif, dan personal lewat gamifikasi dan pembelajaran adaptif.",
    stack: ["React", "Vite", "Supabase", "Railway", "Vercel"]
  },
  {
    title: "Deen", sub: "Platform belajar Islami", done: true, link: "https://web-deen.vercel.app/", img: "/projects/deen.png",
    desc: "Belajar, berlatih, lihat perkembangan: materi, kuis, gamifikasi, ruang belajar, pemantauan progres, dan asisten AI.",
    stack: ["Next.js", "Firebase", "GitHub", "Vercel"]
  },
];
export const classes = [
  { name: "Frontend", skills: ["React", "Next.js", "Astro", "Vite", "GSAP", "Three.js", "Remotion"] },
  { name: "Backend", skills: ["Python", "Django", "Laravel", "PostgreSQL", "Supabase", "Firebase"] },
  { name: "Design Bard", skills: ["Figma", "UI/UX"] },
  { name: "Tinkerer", skills: ["IoT", "Blynk", "Docker", "Proxmox VE", "Git", "GitHub", "Vercel", "Railway", "Unity"] },
];
export const journey = [
  { when: "2024", role: "Staff Dept. Hubungan Masyarakat", where: "HMPS Informatika UIN Sunan Kalijaga Yogyakarta", note: "Berperan di Departemen Hubungan Masyarakat pada Kabinet Aswatha Sanwahita Fakultas Sains dan Teknologi." },
  { when: "Desember 2025", role: "Presenter (7th ICSE 2025)", where: "Fakultas Sains & Teknologi UIN Sunan Kalijaga", note: "Mempresentasikan paper berjudul Analysis of Water Quality Differences via Water Filtration Method using TDS Meter and DS18B20 Temperature Sensor based on ESP32 IoT." },
  { when: "2025 – 2026", role: "ICT Facilitator", where: "UIN Sunan Kalijaga Yogyakarta", note: "Menjadi Fasilitator dalam program ICT (Information and Communication Technology) untuk mahasiswa baru UIN Sunan Kalijaga yang dikelola oleh PTIPD UIN Sunan Kalijaga." },
  { when: "Februari 2026 - Juli 2026", role: "Cohort", where: "Dicoding Indonesia (Remote)", note: "Menjadi Cohort di dalam program Dicoding by DBS Foundation" },
];
export const certs = [
  { title: "Presenter ICSE 2025 (ESP32 IoT Water Filtration)", by: "Fakultas Sains & Teknologi UIN Sunan Kalijaga · 2025", img: "/certs/ICSE.png" },
  { title: "Web Development Competition UINIC 8.0 (Tim Twonce)", by: "HMPS Informatika UIN Sunan Kalijaga · 2026", img: "/certs/WEBDEV.png" },
  { title: "UI/UX Design Competition UINIC 7.0", by: "HMPS Informatika UIN Sunan Kalijaga · 2025", img: "/certs/UIUX.png" },
  { title: "Staff Dept. Hubungan Masyarakat", by: "HMPS Informatika Kabinet Aswatha Sanwahita · 2024", img: "/certs/HMPS.png" },
  { title: "Juara 3 Voli Putra Pekan Olahraga Kampus (POK)", by: "UKM Olahraga UIN Sunan Kalijaga · 2025", img: "/certs/VOLLY.png" },
];
export const certDriveUrl = "https://drive.google.com/drive/folders/105HrX6dYCGJmi9oVlWSn-36UWmUnpn4N?usp=sharing"; // Link folder Google Drive untuk arsip sertifikat Dicoding by DBS Foundation
export const cvFile = "/cv-arham.pdf"; // Taruh file CV PDF kamu di public/cv-arham.pdf
export const contact = { github: "https://github.com/arhmath", email: "arhamathillah13@gmail.com" };
