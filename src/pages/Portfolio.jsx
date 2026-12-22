import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import useReveal from '../lib/useReveal.js';
import Layout, { CtaBand } from '../components/Layout.jsx';
import SpaceCanvas from '../components/SpaceCanvas.jsx';
import DesignLab from '../components/DesignLab.jsx';
import ProjectGrid from '../components/ProjectGrid.jsx';
import { Arrow } from '../components/Icons.jsx';
import { portfolio, common } from '../content.js';
import { systems, clients, certificates, ui } from '../data.js';
import { projects, githubArchive } from '../projects.js';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

function CaseStudies({ t }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setCurrent(Number(e.target.dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <section className="sec wrap" aria-labelledby="cs-title">
      <h2 id="cs-title" className="h2">{t(portfolio.featuredTitle)}</h2>
      <div className="cs">
        <div className="cs-visual" aria-hidden="true">
          <div className="cs-sticky">
            {systems.map((s, i) => (
              <figure key={s.id} className={`cs-frame cs-${s.frame}${i === current ? ' is-on' : ''}`}>
                <img src={s.image} alt="" />
              </figure>
            ))}
            <ol className="cs-dots">
              {systems.map((s, i) => <li key={s.id} className={i === current ? 'is-on' : ''}>{t(s.title)}</li>)}
            </ol>
          </div>
        </div>
        <div className="cs-list">
          {systems.map((s, i) => (
            <article key={s.id} id={s.id} className="cs-item" data-i={i} ref={(el) => { refs.current[i] = el; }}>
              <figure className={`cs-frame-mobile cs-${s.frame}`}><img src={s.image} alt={t(s.imageAlt)} loading="lazy" /></figure>
              <p className="kicker">{t(s.kind)}</p>
              <h3 className="cs-title">{t(s.title)}</h3>
              <p className="cs-role"><span>{t(ui.labels.role)}</span>{t(s.role)}</p>
              <dl className="cs-dl">
                <div><dt>{t(ui.labels.problem)}</dt><dd>{t(s.problem)}</dd></div>
                <div><dt>{t(ui.labels.approach)}</dt><dd>{t(s.approach)}</dd></div>
                <div><dt>{t(ui.labels.outcome)}</dt><dd>{t(s.outcome)}</dd></div>
              </dl>
              <ul className="tags">{s.stack.map((x) => <li key={x}>{x}</li>)}</ul>
              {(s.live || s.source) && (
                <p className="links">
                  {s.live && <a className="link" href={s.live} {...ext}>{t(common.live)} <Arrow /></a>}
                  {s.source && <a className="link" href={s.source} {...ext}>{t(common.source)} <Arrow /></a>}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certs({ t }) {
  const [open, setOpen] = useState(null);
  const closeRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <section className="sec wrap" id="sertifikasi" aria-labelledby="cert-title">
      <div className="sec-head">
        <h2 id="cert-title" className="h2">{t(portfolio.certTitle)}</h2>
        <p className="muted">BNSP, Alibaba Cloud, Dicoding, Skilvul</p>
      </div>
      <ul className="cert-grid">
        <li className="cert-bnsp">
          <span className="cert-badge" aria-hidden="true">BNSP</span>
          <span className="cert-t">{t({ id: 'Teknik Komputer dan Jaringan', en: 'Computer and Network Engineering' })}</span>
          <span className="cert-i">{t({ id: 'Sertifikasi kompetensi BNSP', en: 'BNSP competency certification' })}</span>
        </li>
        {certificates.map((c) => (
          <li key={c.title}>
            <button type="button" onClick={() => setOpen(c)}>
              <img src={c.image} alt="" loading="lazy" />
              <span className="cert-t">{c.title}</span>
              <span className="cert-i">{c.issuer}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${open.title}, ${open.issuer}`} onClick={() => setOpen(null)}>
          <img src={open.image} alt={`${open.title}, ${open.issuer}`} onClick={(e) => e.stopPropagation()} />
          <button ref={closeRef} type="button" className="btn btn-ghost" onClick={() => setOpen(null)}>{t(common.close)}</button>
        </div>
      )}
    </section>
  );
}

function Archive({ t }) {
  return (
    <section className="sec wrap" aria-labelledby="arc-title">
      <div className="sec-head">
        <h2 id="arc-title" className="h2">{t(portfolio.archiveTitle)}</h2>
        <a className="link" href="https://github.com/aidilbayhaqi" {...ext}>github.com/aidilbayhaqi <Arrow /></a>
      </div>
      <div className="archive">
        {githubArchive.map((g) => (
          <div key={t(g.group)}>
            <h3>{t(g.group)}</h3>
            <ul>{g.repos.map((r) => <li key={r}><a href={`https://github.com/aidilbayhaqi/${r}`} {...ext}>{r}</a></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Portfolio() {
  const { t } = useLang();
  useReveal();
  const liveClients = clients.filter((c) => c.url).length;
  return (
    <Layout page="portfolio">
      <header className="page-head">
        <SpaceCanvas preset="header" mode="element" className="head-canvas" />
        <div className="wrap page-intro">
          <p className="kicker">{t({ id: 'Portofolio', en: 'Portfolio' })}</p>
          <h1 className="h1">{t(portfolio.title)}</h1>
          <p className="lead">{t(portfolio.lede)}</p>
          <dl className="stats">
            <div><dt>{t(portfolio.statsSystems)}</dt><dd>{systems.length + 1}</dd></div>
            <div><dt>{t(portfolio.statsClients)}</dt><dd>{liveClients}</dd></div>
            <div><dt>{t(portfolio.statsProjects)}</dt><dd>{projects.length}</dd></div>
            <div><dt>{t(portfolio.statsCerts)}</dt><dd>{certificates.length + 1}</dd></div>
          </dl>
          <nav className="jump" aria-label={t({ id: 'Di halaman ini', en: 'On this page' })}>
            <a href="#cs-title">{t(portfolio.featuredTitle)}</a>
            <a href="#lab">{t(portfolio.designTitle)}</a>
            <a href="#proyek">{t(portfolio.indexTitle)}</a>
            <a href="#sertifikasi">{t(portfolio.certTitle)}</a>
          </nav>
        </div>
      </header>
      <CaseStudies t={t} />
      <section className="sec wrap" id="lab" aria-labelledby="lab-title">
        <div className="sec-head">
          <h2 id="lab-title" className="h2">{t(portfolio.designTitle)}</h2>
          <p className="muted">{t(portfolio.designNote)}</p>
        </div>
        <DesignLab />
      </section>
      <ProjectGrid />
      <Certs t={t} />
      <Archive t={t} />
      <CtaBand />
    </Layout>
  );
}
