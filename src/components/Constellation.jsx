import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import { prefersReducedMotion } from '../lib/motion.js';

export default function Constellation({ groups }) {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const api = useRef(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let cancelled = false;
    const box = ref.current;
    import('../three/constellation.js').then(({ createConstellation }) => {
      if (cancelled) return;
      try {
        api.current = createConstellation(box, groups.map((g) => ({ name: t(g.group), items: g.items })), { reducedMotion: prefersReducedMotion() });
        box.classList.add('is-ready');
      } catch (err) {
        console.warn('WebGL tidak tersedia, konstelasi dilewati.', err);
      }
    });
    return () => { cancelled = true; api.current?.dispose(); api.current = null; };
  // label grup ikut bahasa
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => { api.current?.setActive(active); }, [active]);

  return (
    <div className="const">
      <div className="const-stage" ref={ref} />
      <div className="const-legend" role="group" aria-label={t({ id: 'Sorot kelompok skill', en: 'Highlight a skill group' })}>
        <button type="button" aria-pressed={active === -1} onClick={() => setActive(-1)}>{t({ id: 'Semua', en: 'All' })}</button>
        {groups.map((g, i) => (
          <button key={t(g.group)} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{t(g.group)}</button>
        ))}
      </div>
      {/* Versi teks untuk pembaca layar dan saat WebGL tidak tersedia */}
      <dl className="const-list">
        {groups.map((g, i) => (
          <div key={t(g.group)} className={active === -1 || active === i ? '' : 'is-dim'}>
            <dt>{t(g.group)}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
