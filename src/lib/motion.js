export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Progress scroll halaman penuh (0..1)
export const pageProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
};

// Progress scroll sebuah elemen melewati viewport (0 saat masuk, 1 saat keluar atas)
export const elementProgress = (el) => {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const total = r.height + window.innerHeight;
  return Math.min(1, Math.max(0, (window.innerHeight - r.top) / total));
};
