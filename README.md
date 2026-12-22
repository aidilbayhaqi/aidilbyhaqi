# Portofolio Aidil Bayhaqi — v3 "Orbit"

Multipage (Beranda, Tentang, Portofolio, Kontak) dengan React + Vite dan scene 3D three.js.

```bash
npm install
npm run dev       # http://localhost:5173  (/, /about/, /portfolio/, /contact/)
npm run build     # hasil di dist/
npm run preview
```

## Struktur
- `index.html`, `about/index.html`, `portfolio/index.html`, `contact/index.html` — empat halaman (Vite multi-page).
- `src/pages/` — isi tiap halaman.
- `src/three/space.js` — planet, cincin, satelit, bintang; kamera bergerak mengikuti scroll. Preset: `home`, `header`, `about`, `horizon`.
- `src/three/constellation.js` — konstelasi skill 3D di halaman Tentang (bisa diseret).
- `src/components/DesignLab.jsx` + `src/designs.js` — diagram system design interaktif (LPPM, Groo, QLabs).

## Mengubah konten
- `src/content.js` — teks halaman, biodata, perjalanan karier, kontak, sosial media.
- `src/data.js` — studi kasus, klien, pengalaman, skill, sertifikat.
- `src/projects.js` — semua proyek (kartu 6 per halaman), gambar di `public/img/work/` (960×640), dan arsip GitHub.
- `src/designs.js` — node, alur, dan langkah diagram. Tetap di level konsep: jangan tulis nama tabel, endpoint, kredensial, nama server, atau vendor.

Semua teks dua bahasa: `{ id: '...', en: '...' }`.

## Aksesibilitas dan performa
- three.js dimuat terpisah setelah teks tampil, render berhenti saat tab tidak aktif atau canvas di luar layar.
- `prefers-reduced-motion`: animasi dan rotasi otomatis dimatikan, scene hanya digambar ulang saat scroll.
- Jika WebGL tidak tersedia, halaman tetap utuh tanpa latar 3D; konstelasi punya versi teks.

## Deploy
Vercel: import repo, framework Vite (otomatis). `vercel.json` sudah mengatur URL bersih dan cache aset.
