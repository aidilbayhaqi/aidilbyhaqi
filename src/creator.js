// Data halaman Kreator. Angka diambil dari Instagram dan TikTok pada 21 Desember 2026.
// Perbarui angkanya di sini secara berkala.
const L = (id, en) => ({ id, en });

export const asOf = L('21 Desember 2026', '21 December 2026');

export const creatorCopy = {
  kicker: L('Kreator konten', 'Content creator'),
  title: L('Konten yang menjelaskan teknologi dengan bahasa sehari-hari.', 'Content that explains technology in everyday language.'),
  lede: L(
    'Saya membuat konten edukasi seputar belajar, karier digital, dan teknologi. Saya juga MySkill Ambassador dan menerima kolaborasi UGC untuk brand tech, AI, SaaS, dan edukasi. Naskah, rekaman, dan edit saya kerjakan sendiri.',
    'I make educational content about learning, digital careers, and technology. I’m also a MySkill Ambassador and take UGC collaborations for tech, AI, SaaS, and education brands, writing, filming, and editing everything myself.',
  ),
  statsNote: L('Data publik per', 'Public data as of'),
  platformsTitle: L('Di mana saya aktif', 'Where I post'),
  collabTitle: L('Kolaborasi brand', 'Brand collaborations'),
  workTitle: L('Contoh video', 'Sample videos'),
  workNote: L('Klik video untuk menonton dengan suara. Angka tayangan diambil dari postingan Instagram aslinya.', 'Click a video to watch with sound. View counts come from the original Instagram posts.'),
  topTitle: L('Reels dengan tayangan tertinggi', 'Most-viewed Reels'),
  topNote: L('Lima belas Reels di @haqiiyy_, diurutkan berdasarkan tayangan.', 'Fifteen Reels on @haqiiyy_, sorted by views.'),
  servicesTitle: L('Yang bisa saya buatkan untuk brand', 'What I can make for brands'),
  ctaTitle: L('Mau produk Anda dijelaskan dengan jelas?', 'Want your product explained clearly?'),
  ctaBody: L('Kirim brief singkat: produk, target penonton, dan tujuan videonya. Saya balas dengan ide konsep dan estimasi biaya.', 'Send a short brief: the product, audience, and goal. I’ll reply with a concept idea and a cost estimate.'),
  ctaBtn: L('Kirim brief', 'Send a brief'),
  watch: L('Tonton', 'Watch'),
  views: L('tayangan', 'views'),
  likes: L('suka', 'likes'),
  openPost: L('Buka di Instagram', 'Open on Instagram'),
  close: L('Tutup', 'Close'),
  all: L('Semua', 'All'),
};

export const stats = [
  { value: '942', label: L('follower Instagram', 'Instagram followers') },
  { value: '684', label: L('follower TikTok', 'TikTok followers') },
  { value: '19,8 rb', valueEn: '19.8K', label: L('tayangan dari 15 Reels', 'views across 15 Reels') },
  { value: '1,3 rb', valueEn: '1.3K', label: L('rata-rata tayangan per Reels', 'average views per Reel') },
];

export const platforms = [
  {
    name: 'Instagram',
    handle: '@haqiiyy_',
    url: 'https://www.instagram.com/haqiiyy_/',
    numbers: [['942', L('follower', 'followers')], ['15', L('Reels', 'Reels')], ['501', L('suka', 'likes')]],
    text: L('Personal brand sebagai tech enthusiast: edukasi belajar, karier, dan pengembangan diri untuk mahasiswa dan pekerja muda. Bio: “part of @myskill.id”.', 'Personal brand as a tech enthusiast: learning, careers, and self-development for students and young workers. Bio: “part of @myskill.id”.'),
  },
  {
    name: 'TikTok',
    handle: '@ellmauturu',
    url: 'https://www.tiktok.com/@ellmauturu',
    numbers: [['684', L('follower', 'followers')], ['791', L('suka', 'likes')]],
    text: L('Edukasi dan tips belajar: cara belajar, bedah sistem, dan review buku. Juga dipakai untuk konten afiliasi.', 'Education and learning tips: how to study, system breakdowns, and book reviews. Also used for affiliate content.'),
  },
];

export const collabs = [
  {
    brand: 'MySkill',
    kind: L('Ambassador', 'Ambassador'),
    period: L('Agustus–November 2026', 'August–November 2026'),
    text: L('Bagian dari program ambassador MySkill. Membuat 11 Reels kampanye e-learning dan review CV dengan kode promo pribadi, total sekitar 15,6 rb tayangan.', 'Part of the MySkill ambassador programme. Made 11 campaign Reels for e-learning and CV review with a personal promo code, about 15.6K views in total.'),
    points: [L('11 Reels', '11 Reels'), L('15,6 rb tayangan', '15.6K views'), L('Kode promo pribadi', 'Personal promo code')],
  },
  {
    brand: 'FastMoss',
    kind: L('Afiliasi', 'Affiliate'),
    period: L('Desember 2026', 'December 2026'),
    text: L('Video promo tools analitik TikTok Shop: facecam yang menjelaskan masalah seller, demo fitur di layar, dan versi motion tanpa wajah.', 'Promo videos for a TikTok Shop analytics tool: facecam explaining the seller’s problem, an on-screen feature demo, and a faceless motion version.'),
    points: [L('Facecam + demo layar', 'Facecam + screen demo'), L('Versi motion', 'Motion version'), L('Kode promo', 'Promo code')],
  },
  {
    brand: 'QLabs',
    kind: L('Partner', 'Partner'),
    period: L('2026', '2026'),
    text: L('Konten pengenalan sistem AI customer service dan otomasi untuk bisnis, dijelaskan tanpa istilah teknis berlebihan.', 'Introductory content for an AI customer service and automation system, explained without heavy jargon.'),
    points: [L('Edukasi produk', 'Product education'), L('Talking head', 'Talking head')],
  },
];

// type: demo | talk | motion
export const videos = [
  { slug: 'myskill-2', brand: 'MySkill', type: 'talk', duration: '1:45', title: L('Masih mahasiswa tapi sudah punya penghasilan sendiri?', 'Still a student but already earning?'), format: L('Talking head, cerita personal', 'Talking head, personal story'), ig: { url: 'https://www.instagram.com/reel/Dd5VzLaSgZo/', views: 2705, likes: 105 } },
  { slug: 'myskill-1', brand: 'MySkill', type: 'talk', duration: '1:24', title: L('Grow up tips with MySkill', 'Grow up tips with MySkill'), format: L('Talking head', 'Talking head'), ig: { url: 'https://www.instagram.com/reel/Dcgv5F3yuLM/', views: 837, likes: 40 } },
  { slug: 'myskill-3', brand: 'MySkill', type: 'talk', duration: '1:28', title: L('Upgrade skill bersertifikat: let’s see my journey', 'Certified upskilling: let’s see my journey'), format: L('Talking head', 'Talking head'), ig: { url: 'https://www.instagram.com/reel/DfCjz41SV_F/', views: 716, likes: 27 } },
  { slug: 'myskill-cv-review', brand: 'MySkill', type: 'demo', duration: '1:39', title: L('Tips review CV', 'CV review tips'), format: L('Facecam + demo fitur di layar', 'Facecam + on-screen feature demo'), ig: { url: 'https://www.instagram.com/reel/DfpX4_ryCbg/', views: 708, likes: 29 } },
  { slug: 'fastmoss-demo', brand: 'FastMoss', type: 'demo', duration: '1:12', title: L('Tools powerful buat content creator', 'A powerful tool for content creators'), format: L('Facecam + demo dashboard', 'Facecam + dashboard demo'), ig: { url: 'https://www.instagram.com/reel/DftiXkgybQT/', views: 558, likes: 20 } },
  { slug: 'fastmoss-motion', brand: 'FastMoss', type: 'motion', duration: '0:42', title: L('Preview fitur FastMoss', 'FastMoss feature preview'), format: L('Motion edit tanpa wajah', 'Faceless motion edit') },
  { slug: 'qlabs', brand: 'QLabs', type: 'talk', duration: '0:56', title: L('Memperkenalkan sistem QLabs', 'Introducing the QLabs system'), format: L('Talking head', 'Talking head') },
  { slug: 'konten-it', brand: L('Konten organik', 'Organic content'), type: 'talk', duration: '1:43', title: L('Edukasi seputar belajar ngoding', 'Learning to code, explained'), format: L('Talking head', 'Talking head') },
];

export const videoTypes = [
  { id: 'all', label: L('Semua', 'All') },
  { id: 'talk', label: L('Talking head', 'Talking head') },
  { id: 'demo', label: L('Demo produk', 'Product demo') },
  { id: 'motion', label: L('Motion', 'Motion') },
];

// 15 Reels @haqiiyy_ (tayangan per 21 Des 2026)
export const reels = [
  { code: 'Dd5VzLaSgZo', date: '2026-09-29', views: 2705, likes: 105, title: L('Masih mahasiswa tapi sudah punya penghasilan sendiri?', 'Still a student but already earning?'), brand: 'MySkill' },
  { code: 'DdT6EZ2y5O1', date: '2026-09-15', views: 2304, likes: 45, title: L('“Iseng-iseng upgrade skill di MySkill”', '“Casually upskilling on MySkill”'), brand: 'MySkill' },
  { code: 'DeZg2rOp4D2', date: '2026-10-12', views: 2044, likes: 25, title: L('Gen Z dengan kesibukannya', 'Gen Z and their busy schedule'), brand: null },
  { code: 'DdltjN0SzJ9', date: '2026-09-22', views: 1970, likes: 29, title: L('Upgrade skill lewat e-learning', 'Upskilling through e-learning'), brand: 'MySkill' },
  { code: 'DfUqRLUyT6t', date: '2026-11-04', views: 1921, likes: 29, title: L('Belajar sekalian dapat sertifikat', 'Learn and earn a certificate'), brand: 'MySkill' },
  { code: 'DdCKn9CSQpO', date: '2026-09-08', views: 1359, likes: 30, title: L('Bingung mau upgrade skill di mana?', 'Not sure where to upskill?'), brand: 'MySkill' },
  { code: 'Dctm3KvSkgC', date: '2026-08-31', views: 1349, likes: 39, title: L('Masih mahasiswa tapi sudah punya pengalaman', 'A student with real work experience'), brand: 'MySkill' },
  { code: 'DeMq2_AyJZl', date: '2026-10-07', views: 1117, likes: 11, title: L('“Bang, tutor ngoding?”', '“Teach me to code?”'), brand: 'MySkill' },
  { code: 'Db0W4IsS8iw', date: '2026-08-09', views: 855, likes: 35, title: L('Alasan kenapa otak lu males', 'Why your brain feels lazy'), brand: null },
  { code: 'Dcgv5F3yuLM', date: '2026-08-26', views: 837, likes: 40, title: L('Kuliah aja cukup?', 'Is college enough?'), brand: 'MySkill' },
  { code: 'DcItPRwSvbS', date: '2026-08-17', views: 779, likes: 23, title: L('Kesalahan belajar pakai AI', 'Mistakes when learning with AI'), brand: null },
  { code: 'DfCjz41SV_F', date: '2026-10-28', views: 716, likes: 27, title: L('Let’s see my journey', 'Let’s see my journey'), brand: 'MySkill' },
  { code: 'DfpX4_ryCbg', date: '2026-11-12', views: 708, likes: 29, title: L('Tips review CV', 'CV review tips'), brand: 'MySkill' },
  { code: 'DewooemyjIi', date: '2026-10-21', views: 618, likes: 14, title: L('Mau jago, belajar di mana?', 'Want to get good? Where to learn'), brand: 'MySkill' },
  { code: 'DftiXkgybQT', date: '2026-11-13', views: 558, likes: 20, title: L('Riset produk sebelum bikin konten affiliate', 'Research products before affiliate content'), brand: 'FastMoss' },
];

export const creatorServices = [
  { title: L('Demo aplikasi', 'App demos'), text: L('Screen recording fitur produk digabung facecam. Cocok untuk SaaS, tools AI, dan aplikasi mobile.', 'Product screen recordings with facecam. Great for SaaS, AI tools, and mobile apps.') },
  { title: L('Edukasi explainer', 'Educational explainers'), text: L('Talking head yang menjelaskan konsep dengan bahasa sehari-hari, lalu mengaitkannya ke produk.', 'Talking head that explains a concept in everyday language, then ties it to the product.') },
  { title: L('Review dan testimoni', 'Reviews and testimonials'), text: L('Pengalaman jujur memakai produk: masalah awal, yang dicoba, dan hasilnya.', 'An honest account of using the product: the problem, what I tried, and the result.') },
  { title: L('Variasi hook untuk iklan', 'Hook variations for ads'), text: L('Beberapa pembuka berbeda untuk satu video supaya tim ads bisa menguji yang paling kuat.', 'Several openings for one video so the ads team can test which works best.') },
];
