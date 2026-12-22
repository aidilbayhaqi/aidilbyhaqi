// Diagram system design versi publik: level arsitektur saja.
// Tidak memuat nama tabel, endpoint, kredensial, nama server, atau vendor.
// Koordinat dalam viewBox 1000 x 620. layer: actor | channel | app | service | data | external

const L = (id, en) => ({ id, en });

export const designs = [
  {
    id: 'lppm',
    name: L('Repositori LPPM', 'LPPM Repository'),
    summary: L(
      'Alur karya akademik dari pengajuan sampai bisa dicari publik, dengan verifikasi dan jejak audit di setiap perubahan status.',
      'How academic work moves from submission to public search, with verification and an audit trail on every status change.',
    ),
    nodes: [
      { id: 'pub', layer: 'actor', x: 100, y: 110, label: L('Pengunjung publik', 'Public visitor') },
      { id: 'op', layer: 'actor', x: 100, y: 310, label: L('Dosen / operator', 'Lecturer / operator') },
      { id: 'ver', layer: 'actor', x: 100, y: 510, label: L('Verifikator', 'Verifier') },
      { id: 'web', layer: 'app', x: 330, y: 310, label: L('Aplikasi web', 'Web application'), sub: L('akses berbasis peran', 'role-based access') },
      { id: 'sub', layer: 'service', x: 575, y: 70, label: L('Pengajuan karya', 'Submission') },
      { id: 'imp', layer: 'service', x: 575, y: 190, label: L('Pipeline import', 'Import pipeline'), sub: L('spreadsheet', 'spreadsheet') },
      { id: 'vrf', layer: 'service', x: 575, y: 310, label: L('Verifikasi', 'Verification') },
      { id: 'pbl', layer: 'service', x: 575, y: 430, label: L('Publikasi', 'Publishing') },
      { id: 'src', layer: 'service', x: 575, y: 550, label: L('Pencarian publik', 'Public search') },
      { id: 'db', layer: 'data', x: 850, y: 150, label: L('Basis data relasional', 'Relational database') },
      { id: 'fs', layer: 'data', x: 850, y: 330, label: L('Dokumen privat', 'Private documents') },
      { id: 'aud', layer: 'data', x: 850, y: 510, label: L('Jejak audit', 'Audit trail') },
    ],
    edges: [
      ['op', 'web'], ['ver', 'web'], ['pub', 'web'],
      ['web', 'sub'], ['web', 'imp'], ['web', 'vrf'], ['web', 'pbl'], ['web', 'src'],
      ['sub', 'db'], ['sub', 'fs'], ['imp', 'db'], ['vrf', 'aud'], ['vrf', 'fs'], ['pbl', 'db'], ['pbl', 'aud'], ['src', 'db'],
    ],
    steps: [
      { edges: [['op', 'web'], ['web', 'sub'], ['web', 'imp']], text: L('Dosen atau operator mengajukan karya satu per satu, atau mengimpor banyak data sekaligus dari spreadsheet.', 'Lecturers or operators submit work one at a time, or import many records at once from a spreadsheet.') },
      { edges: [['imp', 'db']], text: L('Import berjalan bertahap: validasi kolom, normalisasi, cek duplikat, cocokkan relasi, lalu pratinjau error sebelum disimpan dalam satu transaksi.', 'The import runs in stages: column validation, normalisation, duplicate checks, relation matching, then an error preview before saving in a single transaction.') },
      { edges: [['sub', 'db'], ['sub', 'fs']], text: L('Metadata masuk ke basis data, sedangkan dokumen disimpan di penyimpanan privat yang terpisah.', 'Metadata goes to the database, while documents go to separate private storage.') },
      { edges: [['ver', 'web'], ['web', 'vrf'], ['vrf', 'fs'], ['vrf', 'aud']], text: L('Verifikator memeriksa metadata dan dokumen. Setiap keputusan tercatat beserta alasannya.', 'Verifiers check the metadata and documents. Every decision is logged with its reason.') },
      { edges: [['web', 'pbl'], ['pbl', 'db'], ['pbl', 'aud']], text: L('Hanya karya yang lolos verifikasi yang bisa dipublikasikan, dan bisa ditarik kembali bila perlu.', 'Only verified work can be published, and it can be withdrawn when needed.') },
      { edges: [['pub', 'web'], ['web', 'src'], ['src', 'db']], text: L('Publik mencari karya berdasarkan penulis, tahun, program studi, atau jenis karya.', 'The public searches by author, year, study program, or type of work.') },
    ],
    decisions: [
      L('Dokumen disimpan terpisah dari metadata publik.', 'Documents are stored apart from public metadata.'),
      L('Import transaksional: semua baris masuk, atau tidak sama sekali.', 'Transactional import: every row lands, or none do.'),
      L('Setiap perubahan status punya jejak audit.', 'Every status change leaves an audit trail.'),
    ],
  },
  {
    id: 'groo',
    name: L('Groo', 'Groo'),
    summary: L(
      'Satu backend untuk tiga aplikasi: pelanggan memesan, mitra barber datang ke rumah, admin memantau transaksi.',
      'One backend for three apps: customers book, barber partners come to the door, admins watch the transactions.',
    ),
    nodes: [
      { id: 'cus', layer: 'actor', x: 100, y: 130, label: L('Aplikasi pelanggan', 'Customer app') },
      { id: 'par', layer: 'actor', x: 100, y: 330, label: L('Aplikasi mitra', 'Partner app') },
      { id: 'adm', layer: 'actor', x: 100, y: 530, label: L('Dashboard admin', 'Admin dashboard') },
      { id: 'api', layer: 'app', x: 330, y: 330, label: L('REST API', 'REST API'), sub: L('autentikasi & peran', 'auth & roles') },
      { id: 'bok', layer: 'service', x: 575, y: 90, label: L('Booking & jadwal', 'Booking & schedule') },
      { id: 'pay', layer: 'service', x: 575, y: 210, label: L('Pembayaran', 'Payments') },
      { id: 'asg', layer: 'service', x: 575, y: 330, label: L('Penugasan mitra', 'Partner assignment') },
      { id: 'trk', layer: 'service', x: 575, y: 450, label: L('Lokasi real-time', 'Live location') },
      { id: 'wal', layer: 'service', x: 575, y: 570, label: L('Dompet & penarikan', 'Wallet & payouts') },
      { id: 'pg', layer: 'external', x: 850, y: 150, label: L('Payment gateway', 'Payment gateway') },
      { id: 'push', layer: 'external', x: 850, y: 300, label: L('Notifikasi push', 'Push notifications') },
      { id: 'map', layer: 'external', x: 850, y: 450, label: L('Layanan peta', 'Maps service') },
      { id: 'db', layer: 'data', x: 850, y: 570, label: L('Basis data', 'Database') },
    ],
    edges: [
      ['cus', 'api'], ['par', 'api'], ['adm', 'api'],
      ['api', 'bok'], ['bok', 'pay'], ['pay', 'pg'], ['pay', 'asg'], ['asg', 'push'], ['api', 'trk'], ['trk', 'map'], ['asg', 'wal'], ['wal', 'db'], ['bok', 'db'], ['api', 'wal'],
    ],
    steps: [
      { edges: [['cus', 'api'], ['api', 'bok']], text: L('Pelanggan memilih layanan, barber, dan jadwal dari aplikasinya.', 'The customer picks a service, a barber, and a time slot in the app.') },
      { edges: [['bok', 'pay'], ['pay', 'pg']], text: L('Pembayaran diproses lewat payment gateway. Pesanan menunggu konfirmasi pembayaran.', 'Payment runs through a payment gateway. The order waits for confirmation.') },
      { edges: [['pay', 'asg'], ['asg', 'push']], text: L('Setelah lunas, pesanan ditugaskan ke mitra dan mitra menerima notifikasi.', 'Once paid, the order is assigned to a partner, who gets a notification.') },
      { edges: [['par', 'api'], ['api', 'trk'], ['trk', 'map']], text: L('Mitra berangkat, lokasinya dikirim real-time ke aplikasi pelanggan.', 'The partner sets off and their location streams live to the customer app.') },
      { edges: [['asg', 'wal'], ['wal', 'db'], ['bok', 'db']], text: L('Pesanan selesai, pendapatan masuk ke dompet mitra dan bisa ditarik.', 'The job completes and earnings land in the partner’s wallet, ready to withdraw.') },
      { edges: [['adm', 'api'], ['api', 'wal']], text: L('Admin memantau transaksi, pengguna, dan permintaan penarikan dana.', 'Admins monitor transactions, users, and payout requests.') },
    ],
    decisions: [
      L('Pembayaran dan dompet dipisah dari alur booking.', 'Payments and wallet live apart from the booking flow.'),
      L('Lokasi dikirim lewat kanal real-time, bukan polling.', 'Location is pushed over a real-time channel instead of polling.'),
      L('Satu API melayani tiga aplikasi dengan peran berbeda.', 'One API serves three apps with different roles.'),
    ],
  },
  {
    id: 'qlabs',
    name: L('QLabs', 'QLabs'),
    summary: L(
      'Asisten AI yang menjawab pelanggan dari berbagai kanal, hanya dari pengetahuan bisnis itu sendiri, dan tahu kapan harus menyerahkan ke manusia.',
      'An AI assistant that answers customers across channels, only from that business’s own knowledge, and knows when to hand over to a person.',
    ),
    nodes: [
      { id: 'cus', layer: 'actor', x: 90, y: 310, label: L('Pelanggan', 'Customer') },
      { id: 'wa', layer: 'channel', x: 280, y: 150, label: L('WhatsApp', 'WhatsApp') },
      { id: 'ig', layer: 'channel', x: 280, y: 310, label: L('Instagram', 'Instagram') },
      { id: 'web', layer: 'channel', x: 280, y: 470, label: L('Chat website', 'Website chat') },
      { id: 'gw', layer: 'app', x: 485, y: 310, label: L('Gateway pesan', 'Message gateway'), sub: L('routing per tenant', 'per-tenant routing') },
      { id: 'ai', layer: 'service', x: 690, y: 170, label: L('Asisten AI', 'AI assistant'), sub: 'RAG' },
      { id: 'crm', layer: 'service', x: 690, y: 400, label: L('CRM & inbox tim', 'CRM & team inbox') },
      { id: 'kb', layer: 'data', x: 895, y: 90, label: L('Basis pengetahuan', 'Knowledge base'), sub: 'vector store' },
      { id: 'llm', layer: 'external', x: 895, y: 250, label: L('Model bahasa', 'Language model'), sub: 'self-hosted' },
      { id: 'wf', layer: 'service', x: 895, y: 400, label: L('Workflow otomasi', 'Automation workflows') },
      { id: 'hum', layer: 'actor', x: 485, y: 540, label: L('Tim CS', 'Support team') },
      { id: 'db', layer: 'data', x: 690, y: 560, label: L('Data per tenant', 'Per-tenant data') },
      { id: 'q', layer: 'data', x: 895, y: 560, label: L('Cache & antrean', 'Cache & queue') },
    ],
    edges: [
      ['cus', 'wa'], ['cus', 'ig'], ['cus', 'web'],
      ['wa', 'gw'], ['ig', 'gw'], ['web', 'gw'],
      ['gw', 'ai'], ['ai', 'kb'], ['ai', 'llm'], ['ai', 'crm'], ['crm', 'hum'], ['crm', 'wf'], ['gw', 'db'], ['gw', 'q'], ['crm', 'db'],
    ],
    steps: [
      { edges: [['cus', 'wa'], ['cus', 'ig'], ['cus', 'web'], ['wa', 'gw'], ['ig', 'gw'], ['web', 'gw']], text: L('Pesan masuk dari WhatsApp, Instagram, atau chat website ke satu gateway.', 'Messages arrive from WhatsApp, Instagram, or website chat into one gateway.') },
      { edges: [['gw', 'db'], ['gw', 'q']], text: L('Gateway mengenali bisnis pemilik percakapan dan memisahkan datanya per tenant. Pesan antre supaya tidak ada yang hilang saat ramai.', 'The gateway identifies which business owns the conversation and keeps data separated per tenant. Messages are queued so none are lost at peak.') },
      { edges: [['gw', 'ai'], ['ai', 'kb']], text: L('Asisten mengambil potongan pengetahuan yang relevan dari dokumen bisnis tersebut.', 'The assistant retrieves relevant passages from that business’s documents.') },
      { edges: [['ai', 'llm']], text: L('Model bahasa menyusun jawaban hanya dari konteks yang diambil, lalu jawaban dikirim balik lewat kanal yang sama.', 'The language model writes an answer from the retrieved context only, and the reply goes back through the same channel.') },
      { edges: [['ai', 'crm'], ['crm', 'hum']], text: L('Kalau keyakinannya rendah atau pelanggan meminta, percakapan diserahkan ke tim CS dan tercatat di CRM.', 'When confidence is low or the customer asks, the conversation is handed to the support team and logged in the CRM.') },
      { edges: [['crm', 'wf'], ['crm', 'db']], text: L('Workflow otomasi menindaklanjuti: follow-up, pengingat, dan update status lead.', 'Automation workflows follow up: reminders, follow-ups, and lead status updates.') },
    ],
    decisions: [
      L('Data setiap bisnis dipisah per tenant.', 'Each business’s data is isolated per tenant.'),
      L('AI hanya menjawab dari basis pengetahuan bisnis, dengan aturan serah-terima ke manusia.', 'The AI answers only from the business’s knowledge base, with defined hand-over rules.'),
      L('Model bahasa bisa di-host sendiri sehingga percakapan tidak perlu keluar dari server.', 'The language model can be self-hosted so conversations never need to leave the server.'),
    ],
  },
];

export const layerLabels = {
  actor: L('Pengguna', 'People'),
  channel: L('Kanal', 'Channels'),
  app: L('Aplikasi', 'Application'),
  service: L('Modul', 'Modules'),
  data: L('Data', 'Data'),
  external: L('Layanan luar', 'External services'),
};
