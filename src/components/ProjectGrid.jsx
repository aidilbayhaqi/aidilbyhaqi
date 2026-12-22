import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import { Arrow } from './Icons.jsx';
import { projects, categories, statusLabel } from '../projects.js';
import { portfolio, common } from '../content.js';

const PER_PAGE = 6;
const ext = { target: '_blank', rel: 'noopener noreferrer' };

function Card({ p, t }) {
  const name = t(p.name);
  const catLabel = t(categories.find((c) => c.id === p.cat)?.label);
  return (
    <article className="pcard">
      <div className="pcard-media">
        {p.img ? (
          <img src={p.img} alt={t({ id: `Tampilan ${name}`, en: `Screenshot of ${name}` })} loading="lazy" width="960" height="640" />
        ) : (
          <div className="pcard-blank" aria-hidden="true"><span>{name.slice(0, 1)}</span></div>
        )}
        <span className={`st st-${p.status} pcard-status`}>{t(statusLabel[p.status])}</span>
      </div>
      <div className="pcard-body">
        <p className="pcard-cat">{catLabel}</p>
        <h3 className="pcard-title">{name}</h3>
        <p className="pcard-role">{t(p.role)}</p>
        <p className="pcard-desc">{t(p.desc)}</p>
        <p className="pcard-stack">{p.stack}</p>
        {(p.live || p.source) && (
          <p className="pcard-links">
            {p.live && <a className="link" href={p.live} {...ext} aria-label={`${t(common.live)}: ${name}`}>{t(common.live)} <Arrow /></a>}
            {p.source && <a className="link" href={p.source} {...ext} aria-label={`${t(common.source)}: ${name}`}>{t(common.source)} <Arrow /></a>}
          </p>
        )}
      </div>
    </article>
  );
}

export default function ProjectGrid() {
  const { t } = useLang();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const top = useRef(null);
  const first = useRef(true);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return projects.filter((p) => (cat === 'all' || p.cat === cat)
      && (!needle || [t(p.name), p.stack, t(p.desc), t(p.role)].join(' ').toLowerCase().includes(needle)));
  }, [cat, q, t]);

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  useEffect(() => { setPage(1); }, [cat, q]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    top.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }, [current]);

  const go = (n) => setPage(Math.min(pages, Math.max(1, n)));
  const from = list.length ? (current - 1) * PER_PAGE + 1 : 0;
  const to = Math.min(current * PER_PAGE, list.length);

  return (
    <section className="sec wrap" id="proyek" aria-labelledby="pg-title" ref={top}>
      <div className="sec-head">
        <h2 id="pg-title" className="h2">{t(portfolio.indexTitle)}</h2>
        <p className="muted">{t(portfolio.indexNote)}</p>
      </div>
      <div className="idx-tools">
        <div className="chips" role="group" aria-label={t({ id: 'Kategori', en: 'Category' })}>
          {categories.map((c) => {
            const n = c.id === 'all' ? projects.length : projects.filter((p) => p.cat === c.id).length;
            return (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {t(c.label)} <span className="chip-n">{n}</span>
              </button>
            );
          })}
        </div>
        <label className="search">
          <span className="sr-only">{t(portfolio.search)}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(portfolio.search)} />
        </label>
      </div>

      <p className="pg-count" aria-live="polite">
        {list.length
          ? t({ id: `Menampilkan ${from}–${to} dari ${list.length} proyek`, en: `Showing ${from}–${to} of ${list.length} projects` })
          : t(portfolio.empty)}
      </p>

      <div className="pgrid">
        {shown.map((p) => <Card key={t(p.name)} p={p} t={t} />)}
      </div>

      {pages > 1 && (
        <nav className="pager" aria-label={t({ id: 'Halaman proyek', en: 'Project pages' })}>
          <button type="button" className="pager-step" onClick={() => go(current - 1)} disabled={current === 1}>
            {t({ id: 'Sebelumnya', en: 'Previous' })}
          </button>
          <ol>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <button type="button" aria-current={n === current ? 'page' : undefined} onClick={() => go(n)} aria-label={t({ id: `Halaman ${n}`, en: `Page ${n}` })}>
                  {n}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="pager-step" onClick={() => go(current + 1)} disabled={current === pages}>
            {t({ id: 'Berikutnya', en: 'Next' })}
          </button>
        </nav>
      )}
    </section>
  );
}
