// Semua teks ada di sini. Format { id: 'Bahasa Indonesia', en: 'English' }.

export const profile = {
  name: 'Aidil Bayhaqi',
  fullName: 'Muhammad Aidil Bayhaqi',
  email: 'm.aidilbayhaqi@gmail.com',
  whatsapp: '6289504322572',
  phoneLabel: '+62 895-0432-2572',
  cv: '/aidil-bayhaqi-cv.pdf',
  location: { id: 'Jakarta, Indonesia', en: 'Jakarta, Indonesia' },
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/aidil-bayhaqi/' },
    { label: 'GitHub', url: 'https://github.com/aidilbayhaqi' },
    { label: 'Instagram', url: 'https://www.instagram.com/haqiiyy_/' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@ellmauturu' },
  ],
};

export const ui = {
  nav: {
    work: { id: 'Karya', en: 'Work' },
    clients: { id: 'Klien', en: 'Clients' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    contact: { id: 'Kontak', en: 'Contact' },
    cv: { id: 'Unduh CV', en: 'Download CV' },
  },
  hero: {
    role: { id: 'Fullstack developer, Jakarta', en: 'Fullstack developer, Jakarta' },
    title: {
      id: 'Saya membangun sistem yang dipakai untuk kerja sehari-hari: ERP, aplikasi layanan, dan website bisnis.',
      en: 'I build the systems people use to run their day: ERP, service apps, and business websites.',
    },
    body: {
      id: 'Partner di QLabs dan founder Digify. Sebelum menulis kode untuk bisnis, saya memasang jaringan di lebih dari 100 kendaraan tambang. Dari sana saya belajar bahwa sistem yang baik adalah sistem yang tetap jalan saat dipakai orang sungguhan.',
      en: 'Partner at QLabs and founder of Digify. Before writing code for businesses, I installed networks on more than 100 mining vehicles. That is where I learned a good system is one that keeps working when real people use it.',
    },
    ctaWork: { id: 'Lihat karya', en: 'See the work' },
    ctaContact: { id: 'Ajak kerja sama', en: 'Work with me' },
    liveTitle: { id: 'Sedang online sekarang', en: 'Live right now' },
    liveNote: { id: 'Sistem dan website yang saya bangun dan masih berjalan.', en: 'Systems and sites I built that are still running.' },
    status: { id: 'Terbuka untuk proyek freelance dan posisi full-time', en: 'Open to freelance projects and full-time roles' },
  },
  sections: {
    systems: { id: 'Sistem pilihan', en: 'Selected systems' },
    systemsNote: {
      id: 'Tiga proyek yang paling menunjukkan cara saya bekerja, dari analisis kebutuhan sampai deployment.',
      en: 'Three projects that show how I work best, from requirements to deployment.',
    },
    clients: { id: 'Website klien', en: 'Client websites' },
    clientsNote: {
      id: 'Dikerjakan lewat Digify untuk profesional dan perusahaan jasa. Konten disusun dari profil resmi klien.',
      en: 'Built through Digify for professionals and service firms. Content is based on each client’s official profile.',
    },
    more: { id: 'Proyek lain', en: 'More projects' },
    moreNote: {
      id: 'Produk sendiri, prototipe, dan konsep. Seluruh repositori publik ada di GitHub.',
      en: 'Own products, prototypes, and concepts. Every public repository is on GitHub.',
    },
    experience: { id: 'Pengalaman', en: 'Experience' },
    education: { id: 'Pendidikan', en: 'Education' },
    services: { id: 'Yang bisa saya kerjakan', en: 'What I can help with' },
    stack: { id: 'Teknologi yang saya pakai', en: 'Tools I use' },
    certs: { id: 'Sertifikasi', en: 'Certifications' },
    contactTitle: { id: 'Ada sistem yang perlu dibangun atau dirapikan?', en: 'Have a system to build or untangle?' },
    contactBody: {
      id: 'Ceritakan masalahnya, bukan hanya daftar fiturnya. Saya balas dalam 1×24 jam dengan pertanyaan lanjutan atau estimasi awal.',
      en: 'Tell me the problem, not just the feature list. I reply within 24 hours with follow-up questions or a first estimate.',
    },
  },
  labels: {
    problem: { id: 'Masalah', en: 'Problem' },
    approach: { id: 'Yang saya bangun', en: 'What I built' },
    outcome: { id: 'Hasil', en: 'Outcome' },
    role: { id: 'Peran', en: 'Role' },
    live: { id: 'Buka situs', en: 'Visit site' },
    source: { id: 'Kode sumber', en: 'Source code' },
    github: { id: 'Semua repositori di GitHub', en: 'All repositories on GitHub' },
    email: { id: 'Kirim email', en: 'Send an email' },
    whatsapp: { id: 'WhatsApp', en: 'WhatsApp' },
    now: { id: 'sekarang', en: 'present' },
    footer: {
      id: 'Dibangun dengan React dan Vite.',
      en: 'Built with React and Vite.',
    },
  },
};

export const live = [
  { name: 'DashAI ERP', host: 'dash-ai-beta.vercel.app', url: 'https://dash-ai-beta.vercel.app/login' },
  { name: 'QLabs', host: 'qlabsagency.com', url: 'https://qlabsagency.com/' },
  { name: 'KJPP Rachmat MP & Rekan', host: 'kjpp-rachmat-mp.vercel.app', url: 'https://kjpp-rachmat-mp.vercel.app' },
  { name: 'RMP Law Firm', host: 'law-firm-rmp.vercel.app', url: 'https://law-firm-rmp.vercel.app' },
  { name: 'Rekajasa Mitra Persada', host: 'rekajasa-mitra-persada-indonesia.vercel.app', url: 'https://rekajasa-mitra-persada-indonesia.vercel.app' },
  { name: 'EduConsult', host: 'edu-consult-two.vercel.app', url: 'https://edu-consult-two.vercel.app/' },
];

export const systems = [
  {
    id: 'dashai',
    title: 'DashAI',
    kind: { id: 'ERP multi-tenant dengan AI assistant', en: 'Multi-tenant ERP with an AI assistant' },
    image: '/img/dashai.jpg',
    imageAlt: { id: 'Dashboard DashAI dengan ringkasan cashflow dan pipeline', en: 'DashAI dashboard showing cashflow and pipeline summaries' },
    frame: 'desktop',
    role: { id: 'Product engineer dan fullstack developer', en: 'Product engineer and fullstack developer' },
    problem: {
      id: 'Data produk, keuangan, HR, CRM, dan penjualan tersebar di banyak tempat, sehingga pemantauan dan pengambilan keputusan lambat.',
      en: 'Product, finance, HR, CRM, and sales data lived in separate places, so monitoring and decisions were slow.',
    },
    approach: {
      id: 'Arsitektur ERP modular dengan akses berbasis peran, data terpisah per tenant, otomasi operasional, dan AI assistant yang membaca data bisnis untuk ringkasan dan rekomendasi.',
      en: 'A modular ERP with role-based access, per-tenant data isolation, operational automation, and an AI assistant that reads business data for summaries and recommendations.',
    },
    outcome: {
      id: 'Satu sistem yang mencakup inventory, CRM, penjualan, procurement, keuangan, HR, dan laporan, dengan layanan backend yang dipisah supaya siap produksi.',
      en: 'One system covering inventory, CRM, sales, procurement, finance, HR, and reporting, with backend services split for production.',
    },
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Qdrant', 'Docker'],
    live: 'https://dash-ai-beta.vercel.app/login',
    source: 'https://github.com/aidilbayhaqi/dashAI',
  },
  {
    id: 'lppm',
    title: { id: 'Repositori Akademik LPPM', en: 'LPPM Academic Repository' },
    kind: { id: 'Sistem repositori untuk Universitas Mitra Bangsa', en: 'Repository system for Universitas Mitra Bangsa' },
    image: '/img/lppm-home.jpg',
    imageAlt: { id: 'Beranda Repositori Akademik LPPM Universitas Mitra Bangsa dengan kolom pencarian karya', en: 'Home page of the LPPM Academic Repository with the search bar' },
    frame: 'desktop',
    role: { id: 'System analyst dan Laravel developer', en: 'System analyst and Laravel developer' },
    problem: {
      id: 'Publikasi, buku, dan HKI dosen tercatat di spreadsheet. Tidak ada jejak siapa yang mengajukan, memverifikasi, atau mengubah data, dan publik sulit mencari karya per program studi.',
      en: 'Lecturers’ publications, books, and IP records lived in spreadsheets. There was no trail of who submitted, verified, or changed data, and the public could not search work by study program.',
    },
    approach: {
      id: 'Master data fakultas, prodi, dosen, dan jurnal; input manual atau import Excel delapan tahap (validasi skema, normalisasi, cek duplikat, pencocokan relasi, preview error, import transaksional); publish dan unpublish yang terkontrol; pencarian publik.',
      en: 'Master data for faculties, programs, lecturers, and journals; manual input or an eight-step Excel import (schema validation, normalisation, duplicate checks, relation matching, error preview, transactional import); controlled publish and unpublish; public search.',
    },
    outcome: {
      id: 'Sedang dalam tahap peluncuran, lengkap dengan tujuh dokumen teknis dari PRD, desain database, keamanan, sampai roadmap pengujian.',
      en: 'Now launching, backed by seven technical documents from PRD and database design to security and a testing roadmap.',
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Excel import'],
  },
  {
    id: 'groo',
    title: 'Groo',
    kind: { id: 'Aplikasi booking barbershop ke rumah', en: 'At-home barbershop booking app' },
    image: '/img/groo-showcase.jpg',
    imageAlt: { id: 'Layar aplikasi Groo untuk memilih layanan barber', en: 'Groo app screen for choosing a barber service' },
    frame: 'showcase',
    role: { id: 'Programmer dan IT support di PT GROO Soluva Indonesia', en: 'Programmer and IT support at PT GROO Soluva Indonesia' },
    problem: {
      id: 'Pelanggan butuh alur booking yang jelas dari ponsel, sementara mitra barber dan admin butuh update pesanan, lokasi, dan pendapatan yang bisa diandalkan.',
      en: 'Customers needed a clear booking flow on their phones, while barber partners and admins needed reliable order, location, and earnings updates.',
    },
    approach: {
      id: 'Merancang ERD, flowchart, dan UI, lalu membangun aplikasi Flutter untuk pelanggan dan mitra dengan backend Laravel: REST API, autentikasi, peta, notifikasi, dan pembayaran.',
      en: 'Designed the ERD, flowcharts, and UI, then built Flutter apps for customers and partners on a Laravel backend: REST API, authentication, maps, notifications, and payments.',
    },
    outcome: {
      id: 'Alur layanan lengkap dari booking, penugasan mitra, status pesanan, lokasi real-time, dompet, sampai penarikan dana.',
      en: 'A complete service flow from booking and partner assignment to order status, real-time location, wallet, and withdrawals.',
    },
    stack: ['Flutter', 'Dart', 'Laravel', 'MySQL', 'Google Maps', 'FCM', 'Midtrans'],
  },
];

export const clients = [
  { name: 'KJPP Rachmat MP & Rekan', industry: { id: 'Kantor jasa penilai publik', en: 'Public appraisal firm' }, image: '/img/kjpp-rmp.webp', url: 'https://kjpp-rachmat-mp.vercel.app' },
  { name: 'RMP Law Firm', industry: { id: 'Firma hukum', en: 'Law firm' }, image: '/img/rmp-lawfirm.webp', url: 'https://law-firm-rmp.vercel.app' },
  { name: 'Rekajasa Mitra Persada Indonesia', industry: { id: 'Konsultan manajemen', en: 'Management consultancy' }, image: '/img/rekajasa-mitra-persada.webp', url: 'https://rekajasa-mitra-persada-indonesia.vercel.app' },
  { name: 'Rachmat Manggala Purba', industry: { id: 'Personal branding penilai publik', en: 'Personal site for a public appraiser' }, image: '/img/rachmat-mp.webp', url: 'https://rachmat-manggala-purba.vercel.app' },
  { name: 'Dr. Mohamad Sinal', industry: { id: 'Personal branding akademisi hukum', en: 'Personal site for a legal academic' }, image: '/img/mohamad-sinal.webp', url: 'https://mohammad-sinal.vercel.app/index.html' },
  { name: 'Yayak Heriyanto', industry: { id: 'Personal branding akademisi statistika', en: 'Personal site for a statistics academic' }, image: '/img/yayak-heriyanto.webp' },
];

export const moreProjects = [
  { name: 'QLabs', type: { id: 'Partner: website CS AI dan CRM untuk klinik kecantikan', en: 'Partner product: AI customer service and CRM site for beauty clinics' }, stack: 'Next.js, TypeScript', live: 'https://qlabsagency.com/', source: 'https://github.com/aidilbayhaqi/qlabs' },
  { name: 'YoruService', type: { id: 'Arsitektur marketplace produk kecantikan dan booking layanan, dengan AI advisor', en: 'Architecture for a beauty marketplace and service booking, with an AI advisor' }, stack: 'Flutter, Next.js, FastAPI', source: 'https://github.com/aidilbayhaqi/yoru' },
  { name: 'EduConsult', type: { id: 'Platform konsultasi pendidikan, pajak, dan bisnis', en: 'Education, tax, and business consultation platform' }, stack: 'Next.js, TypeScript', live: 'https://edu-consult-two.vercel.app/', source: 'https://github.com/aidilbayhaqi/educonsult' },
  { name: 'Webverse Smart Lead', type: { id: 'Landing page dengan chatbot dan alur lead', en: 'Landing page with a chatbot and lead flow' }, stack: 'Next.js, TypeScript', live: 'https://webverseagency.vercel.app', source: 'https://github.com/aidilbayhaqi/webverse' },
  { name: 'Nexus ERP', type: { id: 'Prototipe dashboard ERP', en: 'ERP dashboard prototype' }, stack: 'React, TypeScript', live: 'https://nexus-erp-layout.lovable.app/' },
  { name: 'PropNexus AI', type: { id: 'Prototipe manajemen properti dengan Gemini', en: 'Property management prototype with Gemini' }, stack: 'Next.js, Gemini', source: 'https://github.com/aidilbayhaqi/propnex' },
  { name: 'CloudTop', type: { id: 'Toko top-up cloud phone', en: 'Cloud phone top-up store' }, stack: 'TanStack Start, React', source: 'https://github.com/aidilbayhaqi/pixel-recharge-station' },
  { name: 'Techcommerce', type: { id: 'E-commerce dengan checkout Midtrans', en: 'E-commerce with Midtrans checkout' }, stack: 'Next.js, Express, MySQL', source: 'https://github.com/aidilbayhaqi/computech_ecommerce' },
  { name: 'Absensi Karyawan', type: { id: 'Sistem absensi untuk kampus', en: 'Attendance system for a campus' }, stack: 'Next.js, MySQL', source: 'https://github.com/aidilbayhaqi/Absensi-Umiba' },
  { name: 'Arkana Construct', type: { id: 'Konsep company profile konstruksi', en: 'Construction company profile concept' }, stack: 'HTML, CSS, JS', live: 'https://arkana-construction.vercel.app' },
  { name: 'Terra Palma Nusantara', type: { id: 'Konsep company profile perkebunan dengan 3D scroll', en: 'Plantation company profile concept with 3D scroll' }, stack: 'HTML, CSS, JS', live: 'https://terra-palma.vercel.app' },
  { name: 'NDT Mining Solutions', type: { id: 'Konsep company profile alat berat', en: 'Heavy equipment company profile concept' }, stack: 'HTML, CSS, JS', live: 'https://ndt-mining.vercel.app' },
  { name: 'AURELLE', type: { id: 'Konsep company profile fashion', en: 'Fashion brand concept' }, stack: 'HTML, CSS, JS', live: 'https://aurelle-jet.vercel.app' },
];

export const experience = [
  {
    start: '2026', end: null,
    title: { id: 'Partner, IT architecture dan backend', en: 'Partner, IT architecture and backend' },
    org: 'QLabs (qlabsagency)',
    text: {
      id: 'Membangun AI chatbot, ERP, dan website untuk klien UMKM sampai enterprise bersama partner yang memegang produk AI dan penjualan. Saya merancang infrastruktur produksi: Docker di VPS, PostgreSQL per tenant, Redis, Ollama dan Qdrant untuk AI self-hosted, serta CI/CD GitHub Actions.',
      en: 'Building AI chatbots, ERP, and websites for SMB to enterprise clients with a partner who leads AI product and sales. I designed the production setup: Docker on a VPS, per-tenant PostgreSQL, Redis, Ollama and Qdrant for self-hosted AI, and GitHub Actions CI/CD.',
    },
  },
  {
    start: '2026', end: null,
    title: { id: 'Founder', en: 'Founder' },
    org: 'Digify',
    text: {
      id: 'Studio website untuk UMKM dan profesional di Jabodetabek. Mengerjakan company profile dan personal branding untuk firma hukum, kantor penilai publik, konsultan, dan akademisi.',
      en: 'A website studio for small businesses and professionals around Jakarta. Delivered company profiles and personal sites for a law firm, an appraisal firm, consultants, and academics.',
    },
  },
  {
    start: 'Sep 2025', end: 'Mar 2026',
    title: { id: 'Programmer dan IT support', en: 'Programmer and IT support' },
    org: 'PT GROO Soluva Indonesia, Jakarta Timur',
    text: {
      id: 'Merancang arsitektur aplikasi barbershop ke rumah (ERD, flowchart, UI/UX), membangun aplikasi Flutter dan backend Laravel untuk pelanggan, mitra, dan admin.',
      en: 'Designed the architecture for an at-home barbershop app (ERD, flowcharts, UI/UX) and built the Flutter apps and Laravel backend for customers, partners, and admins.',
    },
  },
  {
    start: 'Sep 2024', end: 'Sep 2025',
    title: { id: 'IT support', en: 'IT support' },
    org: { id: 'PT Leader IT Service Solutions, untuk PT Pamapersada Nusantara, Sangatta', en: 'PT Leader IT Service Solutions, for PT Pamapersada Nusantara, Sangatta' },
    text: {
      id: 'Memasang dan mengonfigurasi jaringan serta perangkat di lebih dari 100 kendaraan operasional tambang, mengelola routing IP dan perangkat Robustel, dan menangani gangguan sesuai SLA.',
      en: 'Installed and configured networks and devices on more than 100 mining vehicles, managed IP routing and Robustel devices, and resolved incidents within SLA.',
    },
  },
  {
    start: 'Des 2022', end: 'Mei 2023',
    title: { id: 'IT support', en: 'IT support' },
    org: 'STIMMA IMMI, Jakarta Selatan',
    text: {
      id: 'Instalasi perangkat dan jaringan laboratorium kampus, konfigurasi MikroTik Winbox, dan perawatan infrastruktur.',
      en: 'Installed campus lab devices and networks, configured MikroTik Winbox, and maintained infrastructure.',
    },
  },
];

export const education = [
  { period: '2025 — ', school: 'Universitas Pamulang', program: { id: 'Sistem Informasi, kelas karyawan, IPK 3,63', en: 'Information Systems, evening program, GPA 3.63' } },
  { period: '2021 — 2024', school: 'SMK Citra Negara', program: { id: 'Teknik Komputer dan Jaringan', en: 'Computer and Network Engineering' } },
];

export const services = [
  { title: { id: 'Website bisnis dan personal branding', en: 'Business and personal websites' }, text: { id: 'Company profile dan situs profesional yang cepat, mudah dirawat, dan jelas mengarahkan ke kontak.', en: 'Company profiles and professional sites that are fast, easy to maintain, and lead clearly to contact.' } },
  { title: { id: 'Sistem custom dan ERP', en: 'Custom systems and ERP' }, text: { id: 'Inventory, keuangan, HR, CRM, atau repositori data dengan hak akses dan jejak audit.', en: 'Inventory, finance, HR, CRM, or data repositories with permissions and audit trails.' } },
  { title: { id: 'Aplikasi mobile layanan', en: 'Service mobile apps' }, text: { id: 'Aplikasi Flutter untuk pelanggan dan mitra: booking, peta, notifikasi, dan pembayaran.', en: 'Flutter apps for customers and partners: booking, maps, notifications, and payments.' } },
  { title: { id: 'Integrasi AI', en: 'AI integration' }, text: { id: 'Chatbot dan asisten yang menjawab dari data bisnis Anda sendiri lewat RAG, bukan menebak.', en: 'Chatbots and assistants that answer from your own business data through RAG instead of guessing.' } },
];

export const stack = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Laravel', 'FastAPI', 'Node.js', 'REST API'] },
  { group: 'Mobile', items: ['Flutter', 'Dart'] },
  { group: { id: 'Data', en: 'Data' }, items: ['PostgreSQL', 'MySQL', 'Redis', 'Qdrant'] },
  { group: 'AI', items: ['RAG', 'LangChain', 'Ollama', 'n8n'] },
  { group: { id: 'Infrastruktur', en: 'Infrastructure' }, items: ['Docker', 'Traefik', 'GitHub Actions', 'MikroTik'] },
];

export const certificates = [
  { title: 'Developer Certificate', issuer: 'Alibaba Cloud', image: '/img/cert-sertifikat-alibaba-cloud.jpg' },
  { title: 'Git Fundamentals', issuer: 'Alibaba Cloud', image: '/img/cert-git-alibaba.jpg' },
  { title: 'Serverless Computing', issuer: 'Alibaba Cloud', image: '/img/cert-serverless-computing.jpg' },
  { title: 'Backend Development', issuer: 'Dicoding', image: '/img/cert-backend-js.jpg' },
  { title: 'Frontend Development', issuer: 'Dicoding', image: '/img/cert-frontend.jpg' },
  { title: 'Flutter Development', issuer: 'Dicoding', image: '/img/cert-flutter-dev.jpg' },
  { title: 'JavaScript Fundamentals', issuer: 'Dicoding', image: '/img/cert-js.jpg' },
  { title: 'React Development', issuer: 'Skilvul', image: '/img/cert-skilvul-react.jpg' },
];
