import { useEffect, useRef } from 'react';
import { prefersReducedMotion, pageProgress, elementProgress } from '../lib/motion.js';

// Memuat three.js secara lazy supaya teks tampil duluan.
export default function SpaceCanvas({ preset = 'home', mode = 'page', className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    let api = null;
    let cancelled = false;
    const canvas = ref.current;
    const getProgress = mode === 'page' ? pageProgress : () => elementProgress(canvas.parentElement);
    import('../three/space.js').then(({ createSpace }) => {
      if (cancelled) return;
      try {
        api = createSpace(canvas, { preset, getProgress, reducedMotion: prefersReducedMotion() });
        canvas.classList.add('is-ready');
      } catch (err) {
        console.warn('WebGL tidak tersedia, latar 3D dilewati.', err);
      }
    });
    return () => { cancelled = true; api?.dispose(); };
  }, [preset, mode]);
  return <canvas ref={ref} className={`space-canvas ${className}`} aria-hidden="true" />;
}
