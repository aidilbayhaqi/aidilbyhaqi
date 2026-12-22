import { useEffect, useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import { nav, common } from '../content.js';
import { profile } from '../data.js';
import { Arrow } from './Icons.jsx';

function Header({ page }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-head${scrolled ? ' is-scrolled' : ''}`}>
      <a className="logo" href="/" aria-label="Aidil Bayhaqi, beranda">
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <circle cx="16" cy="16" r="6.5" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-24 16 16)" opacity=".7" />
        </svg>
        <span>Aidil Bayhaqi</span>
      </a>
      <nav className={`site-nav${open ? ' is-open' : ''}`} aria-label="Utama" id="site-nav">
        {nav.map((n) => (
          <a key={n.key} href={n.href} aria-current={page === n.key ? 'page' : undefined} onClick={() => setOpen(false)}>
            {t(n.label)}
          </a>
        ))}
        <a className="nav-cv" href={profile.cv} download>{t(common.cv)}</a>
      </nav>
      <div className="head-tools">
        <div className="lang" role="group" aria-label="Bahasa / Language">
          <button type="button" aria-pressed={lang === 'id'} onClick={() => setLang('id')}>ID</button>
          <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
        </div>
        <a className="btn btn-gold btn-sm head-cv" href={profile.cv} download>{t(common.cv)}</a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden="true" className="menu-lines" />
        </button>
      </div>
    </header>
  );
}

export function CtaBand() {
  const { t } = useLang();
  return (
    <section className="cta-band wrap" aria-labelledby="cta-title">
      <h2 id="cta-title">{t(common.ctaTitle)}</h2>
      <p>{t(common.ctaBody)}</p>
      <a className="btn btn-gold" href="/contact/">{t(common.ctaBtn)}</a>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-foot">
      <div className="wrap foot-grid">
        <div>
          <p className="foot-name">Muhammad Aidil Bayhaqi</p>
          <p className="foot-note">{t(common.footer)}</p>
        </div>
        <nav aria-label="Footer">
          {nav.map((n) => <a key={n.key} href={n.href}>{t(n.label)}</a>)}
        </nav>
        <ul className="foot-links">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          {profile.links.map((l) => (
            <li key={l.label}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label} <Arrow size={12} /></a></li>
          ))}
        </ul>
      </div>
      <p className="wrap foot-copy">© 2026 Muhammad Aidil Bayhaqi</p>
    </footer>
  );
}

export default function Layout({ page, children }) {
  const { t } = useLang();
  return (
    <>
      <a className="skip" href="#main">{t(common.skip)}</a>
      <Header page={page} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
