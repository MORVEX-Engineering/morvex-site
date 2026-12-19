import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Send } from 'lucide-react';
import { useLang } from '../i18n';
import { mailtoUrl, site, whatsappUrl } from '../config/site';
import { services } from '../data/services';
import { PageHero } from '../components/Blocks';
import { WhatsAppIcon } from '../components/Icons';

type State = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const { t, tr, lang } = useLang();
  const [state, setState] = useState<State>('idle');
  const [picked, setPicked] = useState<string[]>([]);
  const waDirect = whatsappUrl(t.common.waHello);

  function brief(form: HTMLFormElement): { text: string; data: Record<string, string> } {
    const fd = new FormData(form);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => {
      if (k !== 'service') data[k] = String(v).trim();
    });
    data.services = picked.map((id) => tr(services.find((s) => s.id === id)!.short)).join(', ');
    data.language = lang;
    const lines: string[] = [`${t.contact.name}: ${data.name}`, `${t.contact.emailField}: ${data.email}`];
    if (data.phone) lines.push(`${t.contact.phone}: ${data.phone}`);
    if (data.company) lines.push(`${t.contact.company}: ${data.company}`);
    if (data.services) lines.push(`${t.contact.service}: ${data.services}`);
    lines.push(`${t.contact.budget}: ${data.budget}`, `${t.contact.timeline}: ${data.timeline}`, '', data.message);
    return { text: lines.join('\n'), data };
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const { text, data } = brief(form);
    const subject = `${t.contact.subject} — ${data.name}`;
    if (site.formEndpoint) {
      setState('sending');
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, subject, _subject: subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setState('sent');
        form.reset();
        setPicked([]);
      } catch {
        setState('error');
      }
      return;
    }
    window.location.href = mailtoUrl(subject, text);
    setState('sent');
  }

  function sendWhatsApp(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const url = whatsappUrl(brief(form).text);
    if (url) window.open(url, '_blank', 'noopener');
  }

  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container contact-grid">
          <div style={{ display: 'grid', gap: 14 }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 6 }}>{t.contact.directTitle}</h2>
            <a href={`mailto:${site.email}`} className="card card--hover contact-card">
              <span className="icon-box">
                <Mail />
              </span>
              <span>
                <b>{t.contact.emailLabel}</b>
                <span>{site.email}</span>
              </span>
            </a>
            {waDirect && (
              <a href={waDirect} target="_blank" rel="noopener" className="card card--hover contact-card">
                <span className="icon-box" style={{ color: 'var(--wa)', borderColor: 'rgba(37,211,102,.35)', background: 'rgba(37,211,102,.1)' }}>
                  <WhatsAppIcon />
                </span>
                <span>
                  <b>{t.contact.whatsappLabel}</b>
                  <span dir="ltr">{site.phoneDisplay || t.common.whatsapp}</span>
                </span>
              </a>
            )}
            <div className="card contact-card">
              <span className="icon-box">
                <MapPin />
              </span>
              <span>
                <b>{t.contact.locationLabel}</b>
                <span>{tr(site.location)}</span>
              </span>
            </div>
            <div className="card contact-card">
              <span className="icon-box">
                <Clock />
              </span>
              <span>
                <b>{t.contact.hoursLabel}</b>
                <span>{t.contact.hours}</span>
              </span>
            </div>
          </div>

          <form className="card form" onSubmit={onSubmit} noValidate>
            {state === 'sent' && (
              <div className="form-success" role="status">
                {t.contact.success}
              </div>
            )}
            {state === 'error' && (
              <div className="form-success" role="alert" style={{ borderColor: 'rgba(248,113,113,.5)', background: 'rgba(248,113,113,.08)', color: '#fecaca' }}>
                {t.contact.error} <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            )}
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-name">{t.contact.name} *</label>
                <input id="f-name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="f-email">{t.contact.emailField} *</label>
                <input id="f-email" name="email" type="email" required autoComplete="email" dir="ltr" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-phone">{t.contact.phone}</label>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" dir="ltr" />
              </div>
              <div className="field">
                <label htmlFor="f-company">{t.contact.company}</label>
                <input id="f-company" name="company" autoComplete="organization" />
              </div>
            </div>
            <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-2)', marginBottom: 8 }}>{t.contact.service}</legend>
              <div className="choice-row">
                {services.map((s) => (
                  <label key={s.id}>
                    <input
                      type="checkbox"
                      name="service"
                      value={s.id}
                      checked={picked.includes(s.id)}
                      onChange={(e) => setPicked((v) => (e.target.checked ? [...v, s.id] : v.filter((x) => x !== s.id)))}
                    />
                    <span>{tr(s.short)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-budget">{t.contact.budget}</label>
                <select id="f-budget" name="budget" defaultValue={t.contact.budgets[0]}>
                  {t.contact.budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-timeline">{t.contact.timeline}</label>
                <select id="f-timeline" name="timeline" defaultValue={t.contact.timelines[3]}>
                  {t.contact.timelines.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-message">{t.contact.message} *</label>
              <textarea id="f-message" name="message" required placeholder={t.contact.messagePh} />
            </div>
            <div className="btn-row">
              <button type="submit" className="btn btn--primary btn--lg" disabled={state === 'sending'}>
                <Send className="flip" /> {state === 'sending' ? t.contact.sending : t.contact.submit}
              </button>
              {waDirect && (
                <button type="button" className="btn btn--wa btn--lg" onClick={sendWhatsApp}>
                  <WhatsAppIcon /> {t.common.whatsappShort}
                </button>
              )}
            </div>
            {!site.formEndpoint && <p className="form-note">{t.contact.fallbackNote}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
