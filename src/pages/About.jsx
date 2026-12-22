import { useLang } from '../lib/lang.jsx';
import useReveal from '../lib/useReveal.js';
import Layout, { CtaBand } from '../components/Layout.jsx';
import SpaceCanvas from '../components/SpaceCanvas.jsx';
import Constellation from '../components/Constellation.jsx';
import { about, biodata, organizations, softSkills, common } from '../content.js';
import { experience, education, stack, services } from '../data.js';

export default function About() {
  const { t } = useLang();
  useReveal();
  return (
    <Layout page="about">
      <header className="page-head about-head">
        <SpaceCanvas preset="about" mode="element" className="head-canvas" />
        <div className="wrap about-intro">
          <div>
            <p className="kicker">{t({ id: 'Tentang saya', en: 'About me' })}</p>
            <h1 className="h1">{t(about.title)}</h1>
            <p className="lead">{t(about.lede)}</p>
          </div>
          <figure className="about-portrait">
            <img src="/img/profile.jpg" alt="Muhammad Aidil Bayhaqi" width="825" height="913" />
            <figcaption>Muhammad Aidil Bayhaqi, Jakarta</figcaption>
          </figure>
        </div>
      </header>

      <section className="sec wrap dossier" aria-labelledby="dossier-title">
        <h2 id="dossier-title" className="h2">{t(about.dossierTitle)}</h2>
        <dl className="dossier-grid">
          {biodata.map((b) => (
            <div key={t(b.k)}><dt>{t(b.k)}</dt><dd>{t(b.v)}</dd></div>
          ))}
        </dl>
      </section>

      <section className="sec wrap chapters" aria-labelledby="ch-title">
        <h2 id="ch-title" className="h2">{t(about.chaptersTitle)}</h2>
        <ol className="chapter-list">
          {about.chapters.map((c) => (
            <li key={c.year} data-reveal>
              <span className="chapter-year" aria-hidden="true">{c.year}</span>
              <div className="chapter-body">
                <h3><span className="sr-only">{c.year}. </span>{t(c.title)}</h3>
                <p>{t(c.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec wrap" aria-labelledby="const-title">
        <div className="sec-head">
          <h2 id="const-title" className="h2">{t(about.skillsTitle)}</h2>
          <p className="muted">{t(about.skillsNote)}</p>
        </div>
        <Constellation groups={stack} />
      </section>

      <section className="sec wrap" id="pengalaman" aria-labelledby="exp-title">
        <h2 id="exp-title" className="h2">{t({ id: 'Pengalaman', en: 'Experience' })}</h2>
        <ol className="exp-full">
          {experience.map((e) => (
            <li key={e.org + e.start} data-reveal>
              <p className="when">{e.start} — {e.end ?? t(common.now)}</p>
              <div>
                <h3>{t(e.title)}</h3>
                <p className="org">{t(e.org)}</p>
                <p>{t(e.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec wrap" aria-labelledby="svc-title">
        <h2 id="svc-title" className="h2">{t({ id: 'Yang bisa saya kerjakan', en: 'What I can help with' })}</h2>
        <ul className="svc-list">
          {services.map((s) => (
            <li key={t(s.title)} data-reveal><h3>{t(s.title)}</h3><p>{t(s.text)}</p></li>
          ))}
        </ul>
      </section>

      <section className="sec wrap principles" aria-labelledby="pr-title">
        <h2 id="pr-title" className="h2">{t(about.principlesTitle)}</h2>
        <div className="principle-list">
          {about.principles.map((p) => (
            <article key={t(p.title)} data-reveal>
              <h3>{t(p.title)}</h3>
              <p>{t(p.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec wrap two-col" aria-label={t({ id: 'Pendidikan dan organisasi', en: 'Education and organizations' })}>
        <div>
          <h2 className="h3">{t({ id: 'Pendidikan', en: 'Education' })}</h2>
          <ul className="plain-list">
            {education.map((e) => (
              <li key={e.school}>
                <span className="when">{e.period}{e.period.endsWith('— ') ? t(common.now) : ''}</span>
                <strong>{e.school}</strong>
                <span>{t(e.program)}</span>
              </li>
            ))}
          </ul>
          <h2 className="h3 mt">{t(about.softTitle)}</h2>
          <ul className="plain-list">
            {softSkills.map((s) => (
              <li key={t(s.name)}><strong>{t(s.name)}</strong><span>{t(s.note)}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="h3">{t(about.orgTitle)}</h2>
          <ul className="plain-list">
            {organizations.map((o) => (
              <li key={t(o.title) + o.org}>
                <strong>{t(o.title)}</strong>
                <span className="org">{o.org}</span>
                <span>{t(o.text)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
