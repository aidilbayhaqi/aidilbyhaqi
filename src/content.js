// Teks per halaman. Format { id, en }.

export const nav = [
  { href: '/', label: { id: 'Beranda', en: 'Home' }, key: 'home' },
  { href: '/about/', label: { id: 'Tentang', en: 'About' }, key: 'about' },
  { href: '/portfolio/', label: { id: 'Portofolio', en: 'Portfolio' }, key: 'portfolio' },
  { href: '/creator/', label: { id: 'Kreator', en: 'Creator' }, key: 'creator' },
  { href: '/contact/', label: { id: 'Kontak', en: 'Contact' }, key: 'contact' },
];

export const common = {
  cv: { id: 'Unduh CV', en: 'Download CV' },
  skip: { id: 'Langsung ke konten', en: 'Skip to content' },
  footer: { id: 'Dirancang dan dibangun sendiri dengan React dan three.js.', en: 'Designed and built with React and three.js.' },
  available: { id: 'Terbuka untuk proyek freelance dan posisi full-time', en: 'Open to freelance projects and full-time roles' },
  ctaTitle: { id: 'Punya sistem yang perlu dibangun?', en: 'Have a system that needs building?' },
  ctaBody: { id: 'Ceritakan masalahnya. Saya balas dalam 1×24 jam.', en: 'Tell me the problem. I reply within 24 hours.' },
  ctaBtn: { id: 'Mulai percakapan', en: 'Start a conversation' },
  seeAll: { id: 'Lihat semua', en: 'See all' },
  live: { id: 'Buka situs', en: 'Visit site' },
  source: { id: 'Kode sumber', en: 'Source code' },
  close: { id: 'Tutup', en: 'Close' },
  now: { id: 'sekarang', en: 'present' },
};

export const home = {
  heroKicker: { id: 'Fullstack developer dan system builder, Jakarta', en: 'Fullstack developer and system builder, Jakarta' },
  heroLine: {
    id: 'Saya membangun sistem yang dipakai untuk kerja sehari-hari: ERP, aplikasi layanan, website bisnis, dan integrasi AI.',
    en: 'I build the systems people use to run their day: ERP, service apps, business websites, and AI integrations.',
  },
  heroPrimary: { id: 'Lihat portofolio', en: 'View portfolio' },
  heroSecondary: { id: 'Kenalan dulu', en: 'Get to know me' },
  scrollHint: { id: 'Gulir untuk mengorbit', en: 'Scroll to orbit' },

  profileTitle: { id: 'Singkatnya', en: 'In short' },
  profileBody: {
    id: 'Saya Aidil, akrab dipanggil Ell. Karier saya dimulai dari memasang jaringan di laboratorium kampus dan kendaraan tambang, lalu pindah ke membangun aplikasi. Sekarang saya partner di QLabs dan founder Digify, mengerjakan arsitektur, backend, dan produk untuk klien UMKM sampai institusi.',
    en: 'I’m Aidil, Ell for short. My career started installing networks in campus labs and mining vehicles, then moved into building software. Today I’m a partner at QLabs and run Digify, handling architecture, backend, and product for clients from small businesses to institutions.',
  },
  profileLink: { id: 'Selengkapnya tentang saya', en: 'More about me' },

  doingTitle: { id: 'Yang sedang saya kerjakan', en: 'What I’m working on' },
  doing: [
    { title: 'QLabs', text: { id: 'AI customer service, CRM, dan otomasi WhatsApp untuk bisnis. Saya memegang arsitektur dan backend.', en: 'AI customer service, CRM, and WhatsApp automation for businesses. I own architecture and backend.' } },
    { title: 'Digify', text: { id: 'Studio website untuk profesional dan UMKM. Enam website klien sudah online.', en: 'A website studio for professionals and small businesses. Six client sites are live.' } },
    { title: { id: 'Repositori LPPM', en: 'LPPM Repository' }, text: { id: 'Sistem repositori publikasi, buku, dan HKI untuk Universitas Mitra Bangsa. Tahap peluncuran.', en: 'A publications, books, and IP repository for Universitas Mitra Bangsa. Now launching.' } },
    { title: 'DashAI', text: { id: 'ERP multi-tenant dengan AI assistant yang membaca data bisnis.', en: 'A multi-tenant ERP with an AI assistant that reads business data.' } },
  ],

  workTitle: { id: 'Sistem pilihan', en: 'Selected systems' },
  skillsTitle: { id: 'Skill', en: 'Skills' },
  skillsNote: { id: 'Dikelompokkan berdasarkan pekerjaan yang dibantunya, bukan berdasarkan logo.', en: 'Grouped by the work they help finish, not by logo.' },
  certTitle: { id: 'Sertifikasi', en: 'Certifications' },
  certNote: { id: 'BNSP Teknik Komputer dan Jaringan, Alibaba Cloud, Dicoding, dan Skilvul.', en: 'BNSP Computer and Network Engineering, Alibaba Cloud, Dicoding, and Skilvul.' },
  bioTitle: { id: 'Biodata singkat', en: 'Quick facts' },
  expTitle: { id: 'Pengalaman', en: 'Experience' },
};

export const biodata = [
  { k: { id: 'Nama lengkap', en: 'Full name' }, v: 'Muhammad Aidil Bayhaqi' },
  { k: { id: 'Panggilan', en: 'Goes by' }, v: 'Aidil, Ell' },
  { k: { id: 'Domisili', en: 'Based in' }, v: { id: 'Jakarta, Indonesia', en: 'Jakarta, Indonesia' } },
  { k: { id: 'Peran', en: 'Role' }, v: { id: 'Fullstack developer, partner QLabs, founder Digify', en: 'Fullstack developer, partner at QLabs, founder of Digify' } },
  { k: { id: 'Pendidikan', en: 'Education' }, v: { id: 'S1 Sistem Informasi, Universitas Pamulang (berjalan)', en: 'BSc Information Systems, Pamulang University (ongoing)' } },
  { k: { id: 'Fokus', en: 'Focus' }, v: { id: 'ERP, aplikasi layanan, website bisnis, integrasi AI', en: 'ERP, service apps, business websites, AI integration' } },
  { k: { id: 'Bahasa', en: 'Languages' }, v: { id: 'Indonesia, Inggris (teknis)', en: 'Indonesian, English (technical)' } },
  { k: { id: 'Status', en: 'Status' }, v: { id: 'Terbuka untuk freelance dan full-time', en: 'Open to freelance and full-time' } },
];

export const about = {
  title: { id: 'Dari kabel di lapangan ke sistem yang dipakai banyak orang.', en: 'From cables in the field to systems many people rely on.' },
  lede: {
    id: 'Saya belajar teknologi dari sisi yang paling tidak glamor: perangkat yang mati, jaringan yang putus, dan pengguna yang menunggu. Itu yang membentuk cara saya membangun software sekarang.',
    en: 'I learned technology from its least glamorous side: devices that fail, networks that drop, and users who are waiting. That shapes how I build software today.',
  },
  dossierTitle: { id: 'Biodata', en: 'Profile' },
  chaptersTitle: { id: 'Perjalanan', en: 'The path so far' },
  chapters: [
    { year: '2021', title: { id: 'Belajar jaringan di SMK', en: 'Learning networks in vocational school' }, text: { id: 'Teknik Komputer dan Jaringan di SMK Citra Negara. Di luar kelas, saya mengurus website dan proposal untuk teater sekolah.', en: 'Computer and Network Engineering at SMK Citra Negara. Outside class I handled the website and proposals for the school theatre.' } },
    { year: '2022', title: { id: 'IT support pertama', en: 'First IT support job' }, text: { id: 'Memasang perangkat dan jaringan laboratorium di STIMMA IMMI. Belajar bahwa pengguna tidak peduli teknologinya, mereka peduli kelasnya bisa jalan.', en: 'Installing lab devices and networks at STIMMA IMMI. Learned that users don’t care about the technology, they care that class can start.' } },
    { year: '2024', title: { id: 'Setahun di tambang', en: 'A year at a mine site' }, text: { id: 'Di Sangatta, saya memasang jaringan di lebih dari 100 kendaraan operasional tambang dan menangani gangguan sesuai SLA. Downtime di sana berarti produksi berhenti.', en: 'In Sangatta I installed networks on more than 100 mining vehicles and resolved incidents within SLA. Downtime there meant production stopped.' } },
    { year: '2025', title: { id: 'Pindah ke product development', en: 'Moving into product development' }, text: { id: 'Di PT GROO Soluva Indonesia saya merancang dan membangun aplikasi booking barbershop dengan Flutter dan Laravel. Mulai kuliah Sistem Informasi di Universitas Pamulang.', en: 'At PT GROO Soluva Indonesia I designed and built a barbershop booking app with Flutter and Laravel. Started an Information Systems degree at Pamulang University.' } },
    { year: '2026', title: { id: 'Membangun usaha sendiri', en: 'Building my own ventures' }, text: { id: 'Bergabung sebagai partner di QLabs dan memulai Digify. Mengerjakan ERP, repositori akademik, website klien, dan AI yang menjawab dari data bisnis.', en: 'Joined QLabs as a partner and started Digify. Working on ERP, an academic repository, client websites, and AI that answers from business data.' } },
  ],
  skillsTitle: { id: 'Konstelasi skill', en: 'Skill constellation' },
  skillsNote: { id: 'Seret untuk memutar. Pilih kelompok untuk menyorotnya.', en: 'Drag to rotate. Pick a group to highlight it.' },
  principlesTitle: { id: 'Cara saya bekerja', en: 'How I work' },
  principles: [
    { title: { id: 'Software bisnis yang tetap mudah dipahami', en: 'Business software that stays understandable' }, text: { id: 'Hak akses, batas data, dan alur kerja yang jelas, supaya sistem bisa dirawat orang lain setelah saya.', en: 'Clear permissions, data boundaries, and workflows, so someone else can maintain the system after me.' } },
    { title: { id: 'AI membantu keputusan, bukan menggantikan data', en: 'AI supports decisions, it doesn’t replace the data' }, text: { id: 'Asisten yang menjawab dari sumber bisnis yang dipercaya, dengan batas yang jelas kapan harus menyerahkan ke manusia.', en: 'Assistants that answer from trusted business sources, with clear limits on when to hand over to a person.' } },
    { title: { id: 'Produk yang bertahan di luar demo', en: 'Products that survive outside the demo' }, text: { id: 'Responsif, API yang bisa diandalkan, deployment, dan debugging dipikirkan sejak hari pertama.', en: 'Responsive UI, reliable APIs, deployment, and debugging considered from day one.' } },
  ],
  orgTitle: { id: 'Organisasi', en: 'Organizations' },
  softTitle: { id: 'Cara saya bekerja dengan orang', en: 'Working with people' },
};

export const organizations = [
  { title: { id: 'Staf Diplomasi Internal', en: 'Internal Diplomacy Staff' }, org: 'BEM Universitas Mitra Bangsa', text: { id: 'Koordinasi dan komunikasi antar divisi dan pemangku kepentingan mahasiswa.', en: 'Coordination and communication between divisions and student stakeholders.' } },
  { title: { id: 'Divisi IT', en: 'IT Division' }, org: 'Citra Negara Teater (CITTER)', text: { id: 'Website, proposal, dan kebutuhan digital bersama tim publikasi dan desain.', en: 'Website, proposals, and digital needs with the publication and design team.' } },
  { title: { id: 'Divisi Artistik', en: 'Artistic Division' }, org: 'Citra Negara Teater (CITTER)', text: { id: 'Memimpin persiapan properti dan aksesori panggung.', en: 'Led the preparation of stage props and accessories.' } },
];

export const softSkills = [
  { name: { id: 'Memecah masalah', en: 'Problem solving' }, note: { id: 'Masalah besar dipecah jadi langkah yang bisa diuji.', en: 'Big problems broken into testable steps.' } },
  { name: { id: 'Berpikir analitis', en: 'Analytical thinking' }, note: { id: 'Menghubungkan data, alur kerja, dan konteks bisnis.', en: 'Connecting data, workflow, and business context.' } },
  { name: { id: 'Tanggung jawab teknis', en: 'Technical ownership' }, note: { id: 'Dari perencanaan sampai deployment dan perbaikan.', en: 'From planning to deployment and fixes.' } },
  { name: { id: 'Komunikasi', en: 'Communication' }, note: { id: 'Keputusan teknis dijelaskan dengan bahasa yang bisa dibaca klien.', en: 'Technical decisions explained in language clients can read.' } },
];

export const portfolio = {
  title: { id: 'Semua yang pernah saya bangun.', en: 'Everything I’ve built.' },
  lede: { id: 'Sistem produksi, website klien, prototipe, dan diagram arsitektur. Termasuk peran saya di masing-masing proyek.', en: 'Production systems, client websites, prototypes, and architecture diagrams, including my role in each.' },
  statsSystems: { id: 'sistem utama', en: 'core systems' },
  statsClients: { id: 'website klien online', en: 'client sites live' },
  statsProjects: { id: 'proyek tercatat', en: 'projects listed' },
  statsCerts: { id: 'sertifikasi', en: 'certifications' },
  featuredTitle: { id: 'Studi kasus', en: 'Case studies' },
  designTitle: { id: 'Lab system design', en: 'System design lab' },
  designNote: {
    id: 'Diagram arsitektur yang saya gambar ulang di level konsep. Nama tabel, endpoint, kredensial, dan vendor sengaja tidak ditampilkan.',
    en: 'Architecture diagrams redrawn at concept level. Table names, endpoints, credentials, and vendors are intentionally left out.',
  },
  play: { id: 'Putar alur', en: 'Play the flow' },
  pause: { id: 'Jeda', en: 'Pause' },
  stepPrev: { id: 'Langkah sebelumnya', en: 'Previous step' },
  stepNext: { id: 'Langkah berikutnya', en: 'Next step' },
  principlesLabel: { id: 'Keputusan desain', en: 'Design decisions' },
  clientsTitle: { id: 'Website klien', en: 'Client websites' },
  clientsNote: { id: 'Dikerjakan lewat Digify. Gulir untuk melihat semuanya.', en: 'Built through Digify. Scroll to see them all.' },
  indexTitle: { id: 'Semua proyek', en: 'All projects' },
  indexNote: { id: 'Sistem, website klien, produk dan usaha, prototipe, dan konsep. Enam proyek per halaman.', en: 'Systems, client sites, products and ventures, prototypes, and concepts. Six per page.' },
  search: { id: 'Cari proyek atau teknologi', en: 'Search projects or tech' },
  empty: { id: 'Tidak ada proyek yang cocok. Coba kata kunci lain atau pilih Semua.', en: 'No matching projects. Try another keyword or pick All.' },
  colProject: { id: 'Proyek', en: 'Project' },
  colRole: { id: 'Peran', en: 'Role' },
  colStack: { id: 'Teknologi', en: 'Stack' },
  colYear: { id: 'Status', en: 'Status' },
  certTitle: { id: 'Sertifikasi', en: 'Certifications' },
  archiveTitle: { id: 'Arsip GitHub', en: 'GitHub archive' },
};

export const contact = {
  title: { id: 'Mari bangun sesuatu yang dipakai orang.', en: 'Let’s build something people actually use.' },
  lede: { id: 'Untuk proyek, kerja sama konten, atau sekadar diskusi soal sistem. Saya balas dalam 1×24 jam.', en: 'For projects, content collaborations, or just a conversation about systems. I reply within 24 hours.' },
  copy: { id: 'Salin email', en: 'Copy email' },
  copied: { id: 'Email tersalin', en: 'Email copied' },
  formTitle: { id: 'Susun brief singkat', en: 'Put together a short brief' },
  formNote: { id: 'Isi seperlunya. Tombol di bawah akan membuka WhatsApp atau aplikasi email dengan pesan yang sudah tersusun.', en: 'Fill in what you can. The buttons open WhatsApp or your email app with the message already written.' },
  fName: { id: 'Nama', en: 'Name' },
  fOrg: { id: 'Perusahaan atau brand (opsional)', en: 'Company or brand (optional)' },
  fType: { id: 'Kebutuhan', en: 'What you need' },
  fTypes: [
    { id: 'Website bisnis atau personal', en: 'Business or personal website' },
    { id: 'Sistem custom atau ERP', en: 'Custom system or ERP' },
    { id: 'Aplikasi mobile', en: 'Mobile app' },
    { id: 'Integrasi AI atau chatbot', en: 'AI integration or chatbot' },
    { id: 'Kolaborasi konten atau UGC', en: 'Content or UGC collaboration' },
    { id: 'Posisi full-time', en: 'Full-time role' },
  ],
  fMsg: { id: 'Ceritakan masalahnya', en: 'Describe the problem' },
  fMsgPh: { id: 'Mis. stok gudang masih dicatat di Excel dan sering selisih.', en: 'e.g. Warehouse stock is still tracked in Excel and often mismatches.' },
  sendWa: { id: 'Kirim lewat WhatsApp', en: 'Send via WhatsApp' },
  sendMail: { id: 'Kirim lewat email', en: 'Send via email' },
  needName: { id: 'Isi nama dan ceritakan masalahnya dulu supaya pesannya lengkap.', en: 'Add your name and describe the problem so the message is complete.' },
  socialTitle: { id: 'Saya juga aktif membuat konten', en: 'I also create content' },
  socialBody: {
    id: 'Di luar menulis kode, saya rutin membuat konten edukasi seputar teknologi, AI, dan dunia developer. Saya juga menerima kolaborasi konten dan UGC untuk brand tech, AI, SaaS, dan edukasi, dengan naskah, rekaman, dan edit yang saya kerjakan sendiri.',
    en: 'Beyond code, I regularly create educational content about technology, AI, and developer life. I also take content and UGC collaborations for tech, AI, SaaS, and education brands, writing, filming, and editing everything myself.',
  },
  hoursTitle: { id: 'Waktu respons', en: 'Response time' },
  hours: { id: 'Senin–Sabtu, balasan dalam 1×24 jam. Zona waktu WIB (UTC+7).', en: 'Monday–Saturday, replies within 24 hours. Jakarta time (UTC+7).' },
};

export const socials = [
  { name: 'Instagram', handle: '@haqiiyy_', url: 'https://www.instagram.com/haqiiyy_/', text: { id: 'Konten edukasi belajar, karier, dan teknologi. 942 follower, MySkill Ambassador.', en: 'Education on learning, careers, and tech. 942 followers, MySkill Ambassador.' } },
  { name: 'LinkedIn', handle: 'aidil-bayhaqi', url: 'https://www.linkedin.com/in/aidil-bayhaqi/', text: { id: 'Pengalaman kerja, update proyek, dan tulisan seputar membangun sistem.', en: 'Work history, project updates, and notes on building systems.' } },
  { name: 'GitHub', handle: 'aidilbayhaqi', url: 'https://github.com/aidilbayhaqi', text: { id: 'Lebih dari 30 repositori publik: produk, eksperimen, dan latihan.', en: 'More than 30 public repositories: products, experiments, and practice.' } },
  { name: 'TikTok', handle: '@ellmauturu', url: 'https://www.tiktok.com/@ellmauturu', text: { id: 'Tips belajar, bedah sistem, dan review buku. Juga untuk konten afiliasi.', en: 'Learning tips, system breakdowns, and book reviews. Also used for affiliate content.' } },
  { name: { id: 'Portofolio kreator', en: 'Creator portfolio' }, handle: '/creator', url: '/creator/', internal: true, text: { id: 'Contoh video, kolaborasi brand (MySkill, FastMoss, QLabs), dan statistik konten.', en: 'Sample videos, brand collaborations (MySkill, FastMoss, QLabs), and content stats.' } },
];
