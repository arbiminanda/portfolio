// Data proyek. Tambahkan proyek baru sebagai entri baru di array ini.
// Field "image" boleh null; isi dengan path ke file di folder assets/ bila sudah ada.
const PROJECTS = [
  {
    id: "smartfarm",
    accent: "#1F6B4E",
    title: "SmartFarm",
    category: "IoT · Web · Backend",
    period: "2023 – 2024",
    role: "Fullstack Engineer & Tech Lead",
    summary: "Sistem IoT untuk monitoring dan kontrol kondisi growth chamber secara real-time, dari sensor di hardware sampai dashboard web.",
    problem: "Growth chamber untuk budidaya tanaman perlu dipantau dan diatur suhu, kelembapan, dan cahayanya dari jarak jauh, sekaligus bisa dioperasikan langsung oleh operator di lokasi.",
    contributions: [
      "Membangun backend Express.js dengan MySQL untuk data kondisi historis, setpoint, hak akses per chamber, dan unduhan Excel berdasarkan rentang tanggal.",
      "Mengembangkan web dashboard React untuk monitoring live, grafik historis, pengaturan setpoint, foto kamera, dan panel admin.",
      "Mengembangkan gateway onsite berbasis Python di Raspberry Pi dan Beelink, termasuk antarmuka layar sentuh untuk operator.",
      "Mengimplementasikan autentikasi JWT untuk pengguna dan deviceKey untuk perangkat, serta notifikasi email otomatis.",
      "Mengintegrasikan API dengan aplikasi mobile dan service deteksi berbasis Flask.",
      "Memimpin tim riset: membagi tugas, mereview hasil kerja, dan menjadi penghubung antara kebutuhan pengguna dan implementasi."
    ],
    stack: ["Express.js", "Node.js", "MySQL", "React.js", "Server-Sent Events", "JWT", "Python", "Raspberry Pi", "Arduino", "Flask", "Nodemailer", "k6"],
    challenges: [
      {
        title: "Koneksi real-time sering terputus",
        problem: "Saat chamber menyala dalam waktu lama, koneksi SSE sering terputus dan data live berhenti tampil.",
        solution: "Menambahkan penanganan error dan mekanisme reconnect di sisi backend dan gateway. LCD juga tidak lagi mati saat koneksi hilang."
      },
      {
        title: "Angka live terlalu sering berubah",
        problem: "Data yang diperbarui setiap saat membuat angka sulit dibaca oleh pengguna.",
        solution: "Menampilkan nilai rata-rata dengan update setiap 10 detik. Data aktual tetap disimpan di Raspberry Pi."
      },
      {
        title: "Data hilang saat gateway restart",
        problem: "Gateway yang restart secara berkala menyebabkan data live dan setpoint kosong.",
        solution: "Memperbaiki alur pembacaan dan penyimpanan nilai terakhir, sehingga tampilan dan kontrol tetap konsisten setelah restart."
      },
      {
        title: "Satu basis kode untuk perangkat berbeda",
        problem: "Chamber memiliki resolusi layar, jumlah kamera, dan jenis gateway yang berbeda.",
        solution: "Menyesuaikan kode gateway agar mendukung layar 1024x600 dan chamber dengan lima kamera, serta berjalan di Raspberry Pi maupun Beelink."
      },
      {
        title: "Kondisi kritis tidak terpantau",
        problem: "Admin perlu tahu saat chamber offline, air humidifier habis, atau sensor bermasalah tanpa harus memantau dashboard terus-menerus.",
        solution: "Notifikasi email otomatis untuk chamber offline lebih dari 30 menit, air kosong, sensor fault, dan permintaan akses perangkat."
      }
    ],
    hardwareGallery: [
      { src: "assets/hardware-architecture.png", caption: "Arsitektur sistem: aplikasi, cloud, gateway, node, sensor, dan aktuator." },
      { src: "assets/hardware-pcb.png", caption: "PCB interface custom yang menghubungkan mikrokontroler dengan sensor dan aktuator." },
      { src: "assets/hardware-physical.png", caption: "Desain fisik rak tanam, ruang evaporator, dan panel kontrol." },
      { src: "assets/hardware-onsite-display.png", caption: "Alur layar onsite: beranda, kontrol suhu, kelembapan, cahaya, dan foto." }
    ],
    hardware: {
      summary: "Perangkat fisik dirancang sebagai satu sistem terintegrasi. Mikrokontroler mengendalikan sensor dan aktuator, gateway Raspberry Pi menghubungkan data ke server, dan layar sentuh menjadi panel kontrol di lokasi.",
      items: [
        "Mikrokontroler Arduino Mega 2560 membaca sensor suhu, kelembapan, dan cahaya.",
        "Aktuator seperti heater, humidifier, kipas, dan LED dikendalikan melalui relay dan driver MOSFET.",
        "Komunikasi UART antara mikrokontroler dan Raspberry Pi, dengan level converter sebagai penghubung tegangan.",
        "PCB interface custom yang menghubungkan mikrokontroler dengan sensor dan aktuator melalui konektor.",
        "Layar sentuh LCD sebagai antarmuka onsite untuk pengaturan suhu, kelembapan, cahaya, dan melihat foto.",
        "Desain fisik ruang tanam bertingkat, ruang evaporator, dan panel daya 24V, 12V, dan 5V."
      ]
    },
    stats: [
      { value: "73", label: "task ditangani" },
      { value: "39", label: "task backend" },
      { value: "21", label: "task gateway" },
      { value: "12", label: "task frontend" }
    ],
    gallery: [
      { src: "assets/smartfarm-monitor.png", caption: "Halaman monitor untuk memantau banyak chamber sekaligus, dengan warna status per perangkat." },
      { src: "assets/smartfarm-dashboard.png", caption: "Dashboard operator dengan nilai live, setpoint, dan kamera." },
      { src: "assets/smartfarm-device-access.png", caption: "Halaman Device & Access untuk admin: daftar chamber, permintaan akses, dan pendaftaran perangkat." },
      { src: "assets/smartfarm-erd.png", caption: "Struktur database: pengguna, perangkat, akses, data kondisi, dan log." }
    ],
    links: [
      { label: "Buka aplikasi web", url: "https://smartfarm-web-3-0.vercel.app/" }
    ]
  },
  {
    id: "ganesalens",
    accent: "#0E7A73",
    title: "GanesaLens",
    category: "Mobile App · Backend",
    period: "2023 – 2024",
    role: "Backend Engineer",
    summary: "Aplikasi Android untuk membantu petani mengenali kondisi tanaman, memantau prakiraan cuaca, dan berdiskusi dengan ahli maupun komunitas.",
    problem: "Petani membutuhkan cara praktis untuk mendeteksi kondisi tanaman dari foto, mengetahui prakiraan cuaca di wilayahnya, dan bertanya kepada ahli atau sesama petani.",
    contributions: [
      "Merancang dan membangun backend API (Node.js dan MySQL) yang melayani seluruh fitur aplikasi Android.",
      "Mengintegrasikan data prakiraan cuaca BMKG berdasarkan koordinat dan nama kota atau kabupaten.",
      "Membangun alur upload foto hasil deteksi dan riwayat deteksi.",
      "Mengembangkan chat privat dengan ahli, thread komunitas, komentar, dan sistem vote.",
      "Mengintegrasikan login dengan Google, login dengan email, username, atau nomor HP, serta alur reset password.",
      "Membangun notifikasi push Firebase Cloud Messaging dan notifikasi email untuk pesan dan komentar baru.",
      "Menyusun dokumentasi teknis API dan aturan payload yang disepakati dengan tim mobile."
    ],
    stack: ["Node.js", "Express.js", "MySQL", "JWT", "Google Sign-In", "Firebase Cloud Messaging", "Nodemailer", "BMKG API", "Android"],
    challenges: [
      {
        title: "Token push notifikasi per perangkat",
        problem: "Satu pengguna bisa login di beberapa perangkat, sehingga token notifikasi menumpuk dan notifikasi bisa salah sasaran.",
        solution: "Memindahkan token ke tabel user_devices, memperbarui waktu login terakhir, menghapus token ganda, dan menjalankan job untuk perangkat yang tidak aktif lebih dari satu minggu."
      },
      {
        title: "Data cuaca dari sumber resmi",
        problem: "Data BMKG tersedia per wilayah dengan struktur yang harus dipetakan agar sesuai dengan tampilan aplikasi.",
        solution: "Membuat endpoint daftar kota dan kabupaten yang sudah dibersihkan dan diurutkan, serta prakiraan cuaca berdasarkan koordinat atau nama wilayah, lengkap dengan ikon cuaca."
      },
      {
        title: "Format API yang tidak seragam",
        problem: "Format respons dan payload antar endpoint belum konsisten sehingga menyulitkan tim mobile.",
        solution: "Menyepakati aturan payload (query parameter untuk GET, JSON untuk POST tanpa file, dan multipart untuk upload) lalu melakukan refactor struktur respons."
      },
      {
        title: "Request sulit dilacak saat debugging",
        problem: "Tanpa catatan yang memadai, sulit mengetahui apa yang terjadi saat ada error dari aplikasi.",
        solution: "Menyimpan log setiap request ke database termasuk form-data dan detail file, sambil menyembunyikan data sensitif seperti id_token Google."
      }
    ],
    hardware: null,
    stats: [
      { value: "52", label: "task ditangani" },
      { value: "51", label: "task backend" }
    ],
    gallery: [
      { src: "assets/ganesalens-weather.png", caption: "Halaman cuaca: prakiraan per tanggal untuk wilayah yang dipilih, lengkap dengan suhu, kelembapan, dan kondisi cuaca." },
      { src: "assets/ganesalens-login.png", caption: "Halaman login dengan email, username, atau nomor HP." },
      { src: "assets/ganesalens-detection.png", caption: "Ambil foto atau pilih dari galeri untuk deteksi kondisi tanaman." },
      { src: "assets/ganesalens-gallery.png", caption: "Riwayat deteksi beserta hasil dan tanggalnya." },
      { src: "assets/ganesalens-community.png", caption: "Forum komunitas dengan thread, komentar, dan vote." },
      { src: "assets/ganesalens-erd.png", caption: "Struktur database untuk pengguna, file, thread, dan chat." }
    ],
    links: []
  }
];

// Proyek kecil yang ditampilkan sebagai daftar ringkas di bawah proyek utama.
const MINI_PROJECTS = [
  {
    title: "Meta Learning",
    category: "Website · GitHub Pages",
    period: "",
    role: "Pengembang website",
    summary: "Website untuk lembaga les privat Meta Belajar di Bandung. Halaman utamanya memuat program les (online dan tatap muka), keunggulan, jangkauan wilayah, dan informasi pendaftaran.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    url: "https://arbiminanda.github.io/meta-learning/"
  },
  {
    title: "Timekeeper",
    category: "Web app · GitHub Pages",
    period: "",
    role: "Pengembang",
    summary: "Aplikasi time keeper untuk acara. Anda menyusun rundown, mengatur durasi tiap sesi, lalu menjalankan hitung mundur per sesi termasuk overtime. Sisa waktu seluruh acara ikut dipantau dari satu layar.",
    stack: [],
    url: "https://arbiminanda.github.io/timekeeper"
  }
];
