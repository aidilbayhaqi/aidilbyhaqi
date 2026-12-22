import { useLang } from '../lib/lang.jsx';
import useReveal from '../lib/useReveal.js';
import Layout, { CtaBand } from '../components/Layout.jsx';
import SpaceCanvas from '../components/SpaceCanvas.jsx';
import { Arrow } from '../components/Icons.jsx';
import { home, biodata, common } from '../content.js';
import { systems, stack, certificates, experience } from '../data.js';

function Hero({ t }) {
  return (
    <section className="hero wrap" aria-labelledby="hero-name">
      <p className="hero-kicker">{t(home.heroKicker)}</p>
      <h1 id="hero-name" className="hero-name">
        <span>Aidil</span>
        <span>Bayhaqi</span>
      </h1>
      <p className="hero-line">{t(home.heroLine)}</p>
      <div className="hero-cta">
        <a className="btn btn-gold" href="/portfolio/">{t(home.heroPrimary)}</a>
        <a className="btn btn-ghost" href="/about/">{t(home.heroSecondary)}</a>
      </div>
      <p className="status"><span className="status-dot" aria-hidden="true" />{t(common.available)}</p>
      <a className="scroll-hint" href="#ringkas">
        <span aria-hidden="true" className="scroll-line" />
        {t(home.scrollHint)}
      </a>
    </section>
  );
}

function Profile({ t }) {
  return (
    <section className="sec wrap profile" id="ringkas" aria-labelledby="profile-title">
      <figure className="portrait" data-reveal>
        <img src="/img/profile.jpg" alt="Muhammad Aidil Bayhaqi" width="825" height="913" loading="lazy" />
        <svg className="portrait-orbit" viewBox="0 0 200 200" aria-hidden="true">
          <ellipse cx="100" cy="100" rx="96" ry="34" transform="rotate(-18 100 100)" />
          <circle className="portrait-sat" r="3.5" cx="190" cy="80" />
        </svg>
      </figure>
      <div className="profile-text">
        <h2 id="profile-title" className="h2">{t(home.profileTitle)}</h2>
        <p className="lead">{t(home.profileBody)}</p>
        <a className="link" href="/about/">{t(home.profileLink)} <Arrow /></a>
      </div>
      <div className="facts" aria-labelledby="facts-title">
        <h3 id="facts-title" className="h3">{t(home.bioTitle)}</h3>
        <dl>
          {biodata.slice(0, 6).map((b) => (
            <div key={t(b.k)}><dt>{t(b.k)}</dt><dd>{t(b.v)}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Doing({ t }) {
  return (
    <section className="sec wrap" aria-labelledby="doing-title">
      <h2 id="doing-title" className="h2">{t(home.doingTitle)}</h2>
      <ul className="doing">
        {home.doing.map((d) => (
          <li key={t(d.title)} data-reveal>
            <span className="doing-track" aria-hidden="true"><span className="doing-sat" /></span>
            <h3>{t(d.title)}</h3>
            <p>{t(d.text)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Work({ t }) {
  return (
    <section className="sec wrap" aria-labelledby="work-title">
      <div className="sec-head">
        <h2 id="work-title" className="h2">{t(home.workTitle)}</h2>
        <a className="link" href="/portfolio/">{t(common.seeAll)} <Arrow /></a>
      </div>
      <div className="work-rows">
        {systems.map((s) => (
          <a className="work-row" href={`/portfolio/#${s.id}`} key={s.id} data-reveal>
            <span className="work-img"><img src={s.image} alt="" loading="lazy" /></span>
            <span className="work-meta">
              <span className="work-name">{t(s.title)}</span>
              <span className="work-kind">{t(s.kind)}</span>
              <span className="work-role">{t(s.role)}</span>
            </span>
            <Arrow size={20} />
          </a>
        ))}
      </div>
    </section>
  );
}

function Skills({ t }) {
  return (
    <section className="sec wrap" aria-labelledby="skills-title">
      <div className="sec-head">
        <h2 id="skills-title" className="h2">{t(home.skillsTitle)}</h2>
        <p className="muted">{t(home.skillsNote)}</p>
      </div>
      <dl className="skill-grid">
        {stack.map((g) => (
          <div key={t(g.group)} data-reveal>
            <dt>{t(g.group)}</dt>
            <dd>{g.items.map((i) => <span key={i}>{i}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Certs({ t }) {
  return (
    <section className="sec wrap" aria-labelledby="cert-title">
      <div className="sec-head">
        <h2 id="cert-title" className="h2">{t(home.certTitle)}</h2>
        <p className="muted">{t(home.certNote)}</p>
      </div>
      <ul className="cert-strip">
        {certificates.map((c) => (
          <li key={c.title}>
            <img src={c.image} alt="" loading="lazy" />
            <span className="cert-t">{c.title}</span>
            <span className="cert-i">{c.issuer}</span>
          </li>
        ))}
      </ul>
      <a className="link" href="/portfolio/#sertifikasi">{t(common.seeAll)} <Arrow /></a>
    </section>
  );
}

function Experience({ t }) {
  return (
    <section className="sec wrap" aria-labelledby="exp-title">
      <div className="sec-head">
        <h2 id="exp-title" className="h2">{t(home.expTitle)}</h2>
        <a className="link" href="/about/#pengalaman">{t(common.seeAll)} <Arrow /></a>
      </div>
      <ol className="exp-mini">
        {experience.map((e) => (
          <li key={e.org + e.start} data-reveal>
            <span className="when">{e.start} — {e.end ?? t(common.now)}</span>
            <span className="what"><strong>{t(e.title)}</strong> {t(e.org)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Home() {
  const { t } = useLang();
  useReveal();
  return (
    <Layout page="home">
      <div className="space-fixed"><SpaceCanvas preset="home" mode="page" /></div>
      <Hero t={t} />
      <div className="home-body">
        <Profile t={t} />
        <Doing t={t} />
        <Work t={t} />
        <Skills t={t} />
        <Certs t={t} />
        <Experience t={t} />
        <CtaBand />
      </div>
    </Layout>
  );
}
