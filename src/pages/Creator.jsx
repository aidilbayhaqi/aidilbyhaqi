import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import useReveal from '../lib/useReveal.js';
import { prefersReducedMotion } from '../lib/motion.js';
import Layout from '../components/Layout.jsx';
import SpaceCanvas from '../components/SpaceCanvas.jsx';
import { Arrow } from '../components/Icons.jsx';
import {
  asOf, creatorCopy as c, stats, platforms, collabs, videos, videoTypes, reels, creatorServices,
} from '../creator.js';

const ext = { target: '_blank', rel: 'noopener noreferrer' };
const media = (slug, suffix = '') => `/media/creator/${slug}${suffix}`;

function useNumber(lang) {
  return (n) => n.toLocaleString(lang === 'en' ? 'en-US' : 'id-ID');
}

function Player({ video, onClose, t, fmt }) {
  const ref = useRef(null);
  const vid = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!video) { if (d?.open) d.close(); return; }
    if (!d.open) d.showModal();
    vid.current?.play().catch(() => {});
  }, [video]);
  const close = () => { vid.current?.pause(); onClose(); };
  return (
    <dialog
      ref={ref}
      className="cr-player"
      aria-label={video ? t(video.title) : ''}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      {video && (
        <div className="cr-player-inner">
          <video ref={vid} src={media(video.slug, '.mp4')} poster={media(video.slug, '.jpg')} controls playsInline preload="metadata" />
          <div className="cr-player-meta">
            <p className="kicker">{t(video.brand)}</p>
            <h3>{t(video.title)}</h3>
            <p className="muted">{t(video.format)}, {video.duration}</p>
            {video.ig && (
              <p className="cr-player-ig">
                <strong>{fmt(video.ig.views)}</strong> {t(c.views)}, <strong>{fmt(video.ig.likes)}</strong> {t(c.likes)}
              </p>
            )}
            <div className="cr-player-actions">
              {video.ig && <a className="link" href={video.ig.url} {...ext}>{t(c.openPost)} <Arrow /></a>}
              <button type="button" className="btn btn-ghost btn-sm" onClick={close}>{t(c.close)}</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function HeroReel({ onOpen, t }) {
  const reduce = prefersReducedMotion();
  const picks = ['myskill-2', 'myskill-cv-review', 'fastmoss-demo'].map((s) => videos.find((v) => v.slug === s));
  return (
    <div className="cr-reel" aria-label={t({ id: 'Cuplikan video', en: 'Video previews' })}>
      {picks.map((v, i) => (
        <button key={v.slug} type="button" className={`cr-phone cr-phone-${i + 1}`} onClick={() => onOpen(v)} aria-label={`${t(c.watch)}: ${t(v.title)}`}>
          <video muted loop playsInline autoPlay={!reduce} preload="metadata" poster={media(v.slug, '.jpg')}>
            <source src={media(v.slug, '-loop.mp4')} type="video/mp4" />
          </video>
          <span className="cr-phone-tag">{t(v.brand)}</span>
        </button>
      ))}
    </div>
  );
}

function VideoGrid({ onOpen, t, fmt }) {
  const [type, setType] = useState('all');
  const list = useMemo(() => videos.filter((v) => type === 'all' || v.type === type), [type]);
  return (
    <section className="sec wrap" id="video" aria-labelledby="cr-work-title">
      <div className="sec-head">
        <h2 id="cr-work-title" className="h2">{t(c.workTitle)}</h2>
        <p className="muted">{t(c.workNote)}</p>
      </div>
      <div className="chips cr-chips" role="group" aria-label={t({ id: 'Saring format video', en: 'Filter by format' })}>
        {videoTypes.map((vt) => {
          const n = vt.id === 'all' ? videos.length : videos.filter((v) => v.type === vt.id).length;
          return (
            <button key={vt.id} type="button" aria-pressed={type === vt.id} onClick={() => setType(vt.id)}>
              {t(vt.label)} <span className="chip-n">{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="cr-grid">
        {list.map((v) => (
          <li key={v.slug} className="cr-card">
            <button type="button" className="cr-card-media" onClick={() => onOpen(v)} aria-label={`${t(c.watch)}: ${t(v.title)}`}>
              <img src={media(v.slug, '.jpg')} alt="" loading="lazy" width="540" height="960" />
              <span className="cr-dur">{v.duration}</span>
              <span className="cr-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </span>
            </button>
            <p className="cr-card-brand">{t(v.brand)}</p>
            <h3 className="cr-card-title">{t(v.title)}</h3>
            <p className="cr-card-format">{t(v.format)}</p>
            {v.ig && <p className="cr-card-stat"><strong>{fmt(v.ig.views)}</strong> {t(c.views)}, <strong>{fmt(v.ig.likes)}</strong> {t(c.likes)}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function TopReels({ t, fmt, lang }) {
  const max = Math.max(...reels.map((r) => r.views));
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? reels : reels.slice(0, 6);
  const date = (d) => new Date(d).toLocaleDateString(lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short' });
  return (
    <section className="sec wrap" aria-labelledby="cr-top-title">
      <div className="sec-head">
        <h2 id="cr-top-title" className="h2">{t(c.topTitle)}</h2>
        <p className="muted">{t(c.topNote)}</p>
      </div>
      <ol className="cr-top">
        {shown.map((r, i) => (
          <li key={r.code} data-reveal>
            <a href={`https://www.instagram.com/reel/${r.code}/`} {...ext}>
              <span className="cr-rank">{i + 1}</span>
              <span className="cr-top-main">
                <span className="cr-top-title">{t(r.title)}</span>
                <span className="cr-top-meta">{[date(r.date), r.brand, `${fmt(r.likes)} ${t(c.likes)}`].filter(Boolean).join(', ')}</span>
                <span className="cr-bar" aria-hidden="true"><span style={{ width: `${(r.views / max) * 100}%` }} /></span>
              </span>
              <span className="cr-views"><strong>{fmt(r.views)}</strong> {t(c.views)}</span>
            </a>
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-ghost btn-sm cr-more" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll}>
        {showAll ? t({ id: 'Tampilkan 6 teratas', en: 'Show top 6' }) : t({ id: 'Tampilkan semua 15 Reels', en: 'Show all 15 Reels' })}
      </button>
    </section>
  );
}

export default function Creator() {
  const { t, lang } = useLang();
  const fmt = useNumber(lang);
  const [open, setOpen] = useState(null);
  useReveal();
  return (
    <Layout page="creator">
      <header className="page-head cr-head">
        <SpaceCanvas preset="about" mode="element" className="head-canvas" />
        <div className="wrap cr-intro">
          <div>
            <p className="kicker">{t(c.kicker)}</p>
            <h1 className="h1">{t(c.title)}</h1>
            <p className="lead">{t(c.lede)}</p>
            <div className="hero-cta">
              <a className="btn btn-gold" href="#video">{t({ id: 'Tonton contoh video', en: 'Watch samples' })}</a>
              <a className="btn btn-ghost" href="/contact/">{t(c.ctaBtn)}</a>
            </div>
          </div>
          <HeroReel onOpen={setOpen} t={t} />
        </div>
        <div className="wrap">
          <dl className="stats cr-stats">
            {stats.map((s) => (
              <div key={t(s.label)}><dt>{t(s.label)}</dt><dd>{lang === 'en' && s.valueEn ? s.valueEn : s.value}</dd></div>
            ))}
          </dl>
          <p className="cr-asof">{t(c.statsNote)} {t(asOf)}</p>
        </div>
      </header>

      <section className="sec wrap" aria-labelledby="cr-plat-title">
        <h2 id="cr-plat-title" className="h2">{t(c.platformsTitle)}</h2>
        <div className="cr-platforms">
          {platforms.map((p) => (
            <a key={p.name} className="cr-platform" href={p.url} {...ext} data-reveal>
              <span className="cr-platform-top">
                <span className="cr-platform-name">{p.name}</span>
                <span className="cr-platform-handle">{p.handle} <Arrow /></span>
              </span>
              <span className="cr-platform-nums">
                {p.numbers.map(([n, l]) => <span key={t(l)}><strong>{n}</strong>{t(l)}</span>)}
              </span>
              <span className="cr-platform-text">{t(p.text)}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="cr-collab-title">
        <h2 id="cr-collab-title" className="h2">{t(c.collabTitle)}</h2>
        <ul className="cr-collabs">
          {collabs.map((b) => (
            <li key={b.brand} data-reveal>
              <div className="cr-collab-head">
                <h3>{b.brand}</h3>
                <p><span className="cr-badge">{t(b.kind)}</span> {t(b.period)}</p>
              </div>
              <p className="cr-collab-text">{t(b.text)}</p>
              <ul className="tags">{b.points.map((pt) => <li key={t(pt)}>{t(pt)}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      <VideoGrid onOpen={setOpen} t={t} fmt={fmt} />
      <TopReels t={t} fmt={fmt} lang={lang} />

      <section className="sec wrap" aria-labelledby="cr-svc-title">
        <h2 id="cr-svc-title" className="h2">{t(c.servicesTitle)}</h2>
        <ul className="svc-list">
          {creatorServices.map((s) => (
            <li key={t(s.title)} data-reveal><h3>{t(s.title)}</h3><p>{t(s.text)}</p></li>
          ))}
        </ul>
      </section>

      <section className="cta-band wrap" aria-labelledby="cr-cta-title">
        <h2 id="cr-cta-title">{t(c.ctaTitle)}</h2>
        <p>{t(c.ctaBody)}</p>
        <a className="btn btn-gold" href="/contact/">{t(c.ctaBtn)}</a>
      </section>

      <Player video={open} onClose={() => setOpen(null)} t={t} fmt={fmt} />
    </Layout>
  );
}
