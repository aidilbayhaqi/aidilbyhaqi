import { useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import Layout from '../components/Layout.jsx';
import SpaceCanvas from '../components/SpaceCanvas.jsx';
import { Arrow } from '../components/Icons.jsx';
import { contact, socials, common } from '../content.js';
import { profile } from '../data.js';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

function Brief({ t }) {
  const [f, setF] = useState({ name: '', org: '', type: 0, msg: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const compose = () => {
    const type = t(contact.fTypes[Number(f.type)]);
    return [
      `Halo Aidil, saya ${f.name}${f.org ? ` dari ${f.org}` : ''}.`,
      `Kebutuhan: ${type}.`,
      '',
      f.msg,
    ].join('\n');
  };
  const send = (via) => (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.msg.trim()) { setError(t(contact.needName)); return; }
    setError('');
    const body = compose();
    const url = via === 'wa'
      ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(body)}`
      : `mailto:${profile.email}?subject=${encodeURIComponent(`${t(contact.fTypes[Number(f.type)])} — ${f.name}`)}&body=${encodeURIComponent(body)}`;
    window.open(url, via === 'wa' ? '_blank' : '_self', 'noopener');
  };
  return (
    <form className="brief" onSubmit={send('wa')} noValidate aria-labelledby="brief-title">
      <h2 id="brief-title" className="h3">{t(contact.formTitle)}</h2>
      <p className="muted">{t(contact.formNote)}</p>
      <div className="field-row">
        <label className="field">
          <span>{t(contact.fName)}</span>
          <input value={f.name} onChange={set('name')} autoComplete="name" required aria-invalid={!!error && !f.name.trim()} />
        </label>
        <label className="field">
          <span>{t(contact.fOrg)}</span>
          <input value={f.org} onChange={set('org')} autoComplete="organization" />
        </label>
      </div>
      <fieldset className="field types">
        <legend>{t(contact.fType)}</legend>
        <div className="type-grid">
          {contact.fTypes.map((ty, i) => (
            <label key={i} className="type-opt">
              <input type="radio" name="type" value={i} checked={Number(f.type) === i} onChange={set('type')} />
              <span>{t(ty)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span>{t(contact.fMsg)}</span>
        <textarea rows="5" value={f.msg} onChange={set('msg')} placeholder={t(contact.fMsgPh)} required aria-invalid={!!error && !f.msg.trim()} />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="brief-actions">
        <button type="submit" className="btn btn-gold">{t(contact.sendWa)}</button>
        <button type="button" className="btn btn-ghost" onClick={send('mail')}>{t(contact.sendMail)}</button>
      </div>
    </form>
  );
}

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <Layout page="contact">
      <header className="contact-head">
        <SpaceCanvas preset="horizon" mode="element" className="horizon-canvas" />
        <div className="wrap contact-intro">
          <p className="kicker">{t({ id: 'Kontak', en: 'Contact' })}</p>
          <h1 className="h1">{t(contact.title)}</h1>
          <p className="lead">{t(contact.lede)}</p>
          <div className="mail-row">
            <a className="mail-big" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>{copied ? t(contact.copied) : t(contact.copy)}</button>
            <span className="sr-only" aria-live="polite">{copied ? t(contact.copied) : ''}</span>
          </div>
          <div className="hero-cta">
            <a className="btn btn-gold" href={`https://wa.me/${profile.whatsapp}`} {...ext}>WhatsApp {profile.phoneLabel}</a>
            <a className="btn btn-ghost" href={profile.cv} download>{t(common.cv)}</a>
          </div>
        </div>
      </header>

      <section className="sec wrap contact-grid">
        <Brief t={t} />
        <aside className="contact-side">
          <section aria-labelledby="soc-title">
            <h2 id="soc-title" className="h3">{t(contact.socialTitle)}</h2>
            <p>{t(contact.socialBody)}</p>
            <ul className="soc-list">
              {socials.map((s) => (
                <li key={t(s.name)}>
                  <a href={s.url} {...(s.internal ? {} : ext)}>
                    <span className="soc-name">{t(s.name)} <Arrow /></span>
                    <span className="soc-handle">{s.handle}</span>
                    <span className="soc-text">{t(s.text)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="hours-title" className="hours">
            <h2 id="hours-title" className="h3">{t(contact.hoursTitle)}</h2>
            <p>{t(contact.hours)}</p>
            <p className="status"><span className="status-dot" aria-hidden="true" />{t(common.available)}</p>
          </section>
        </aside>
      </section>
    </Layout>
  );
}
