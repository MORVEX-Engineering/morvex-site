import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, BatteryCharging, Car, Check, Copy, Factory, GraduationCap, HeartPulse, Hotel, Mail, MapPin, MessagesSquare, Package, Phone, Plus, Utensils } from 'lucide-react';
import { useLang } from '../i18n';
import { useFx } from '../i18n/fx';
import { mailtoUrl, site, whatsappUrl } from '../config/site';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { team, initials, disciplines } from '../data/team';
import { faqs, industries, process, whyUs } from '../data/content';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';
import { ServiceIcon } from '../components/ServiceIcon';
import { GitHubIcon, WhatsAppIcon } from '../components/Icons';
import { Board3D } from '../components/fx/Board3D';
import { CircuitBg, Clock, CountUp, SectionRail, Typed } from '../components/fx/Fx';
import { ArchStrip, ExampleProject, LiveDash } from '../components/home/ArchStrip';
import { ProjectGrid } from '../components/home/ProjectGrid';
import { Pinout } from '../components/home/Pinout';
import { Scope, Terminal } from '../components/home/Lab';

const industryIcons = { utensils: Utensils, factory: Factory, car: Car, heart: HeartPulse, battery: BatteryCharging, hotel: Hotel, package: Package, graduation: GraduationCap };

/** Numbered section heading: "03 / SERVICES" over the title. */
function NumHead({ n, label, title, lead, children, center }: { n: string; label: string; title: ReactNode; lead?: string; children?: ReactNode; center?: boolean }) {
  return (
    <Reveal className={`numhead${children ? ' numhead--row' : ''}${center ? ' numhead--center' : ''}`}>
      <div>
        <span className="numlabel">
          {n} / {label}
        </span>
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </Reveal>
  );
}

function CopyEmail() {
  const f = useFx();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setDone(true);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <div className="copy-email">
      <code>{site.email}</code>
      <button type="button" onClick={copy} aria-live="polite">
        {done ? <Check /> : <Copy />} {done ? f.contact.copied : f.contact.copy}
      </button>
    </div>
  );
}

export default function Home() {
  const { t, tr, p } = useLang();
  const f = useFx();
  const wa = whatsappUrl(t.common.waHello);
  const example = projects.find((x) => x.id === 'smart-bms') ?? projects.find((x) => x.images.length)!;
  const stats = [
    { v: String(projects.length), l: t.home.statsProjects },
    { v: String(team.length), l: t.home.statsTeam },
    { v: String(services.length), l: t.home.statsDisciplines },
    { v: '180+', l: t.home.statsPortfolio },
  ];
  const rail = [
    { id: 'top', label: 'MORVEX' },
    { id: 'about', label: f.sec.about },
    { id: 'how', label: f.sec.how },
    { id: 'services', label: f.sec.services },
    { id: 'process', label: f.sec.process },
    { id: 'work', label: f.sec.work },
    { id: 'caps', label: f.sec.caps },
    { id: 'lab', label: f.sec.lab },
    { id: 'team', label: f.sec.team },
    { id: 'faq', label: f.sec.faq },
    { id: 'contact', label: f.sec.contact },
  ];

  return (
    <>
      <SectionRail items={rail} />

      {/* HERO */}
      <section className="hero2" id="top">
        <CircuitBg />
        <div className="container hero2__grid">
          <div className="hero2__copy">
            <span className="pill">
              <i /> {f.hero.pill}
            </span>
            <div>
              <p className="hero2__hello">{f.hero.hello}</p>
              <h1 className="hero2__name">
                {f.hero.name1} <span className="grad-text">{f.hero.name2}</span>
              </h1>
            </div>
            <p className="hero2__role">
              <Typed words={f.hero.roles} label={f.hero.rolesLabel} />
            </p>
            <p className="hero2__statement">
              {t.home.h1a} {t.home.h1b}
            </p>
            <p className="hero2__lead">{t.home.lead}</p>
            <div className="btn-row">
              <a href="#work" className="btn btn--primary btn--lg">
                {t.home.ctaSecondary} <ArrowDown />
              </a>
              <Link to={p('/contact')} className="btn btn--ghost btn--lg">
                {t.home.ctaPrimary} <ArrowUpRight className="flip" />
              </Link>
            </div>
            <div className="hero2__meta">
              <Clock label={f.hero.clock} />
              <div className="socials">
                <a href={site.social.github} target="_blank" rel="noopener" aria-label="GitHub">
                  <GitHubIcon />
                </a>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener" aria-label={t.common.whatsapp}>
                    <WhatsAppIcon />
                  </a>
                )}
                <a href={`mailto:${site.email}`} aria-label={t.common.email}>
                  <Mail />
                </a>
              </div>
            </div>
          </div>
          <Board3D />
        </div>
        <a href="#about" className="scroll-cue" aria-label={f.hero.scroll}>
          <span />
        </a>
      </section>

      {/* STATS */}
      <section className="container stats-wrap" aria-label="MORVEX in numbers">
        <Reveal className="stats">
          {stats.map((s) => (
            <div key={s.l} className="stat">
              <span className="stat__value grad-text">
                <CountUp value={s.v} />
              </span>
              <span className="stat__label">{s.l}</span>
            </div>
          ))}
        </Reveal>
      </section>

      {/* 01 ABOUT */}
      <section className="section" id="about">
        <div className="container about2">
          <Reveal className="about2__media">
            <Img src="/images/projects/pager-1" alt={tr({ en: 'MORVEX restaurant paging system: custom boards and enclosure', ar: 'نظام البيجر للمطاعم من MORVEX: لوحات وغلاف مصمم خصيصًا' })} sizes="(max-width: 980px) 100vw, 45vw" />
            <span className="about2__loc">
              <MapPin /> {f.about.location}
            </span>
          </Reveal>
          <div className="about2__copy">
            <NumHead n="01" label={f.sec.about} title={f.about.title} />
            <Reveal className="prose">
              <p>{t.about.lead}</p>
              <p>{t.about.story2}</p>
            </Reveal>
            <Reveal className="card about2__card">
              <span className="kicker">{f.about.cardLabel}</span>
              <p>{t.about.mission}</p>
              <span className="kicker">{f.about.chipsLabel}</span>
              <div className="chips">
                {services.map((s) => (
                  <Link key={s.id} to={p(`/services/${s.id}`)} className="chip">
                    {tr(s.short)}
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 HOW WE BUILD */}
      <section className="section band" id="how">
        <div className="container">
          <NumHead n="02" label={f.sec.how} title={f.how.title} lead={f.how.lead} />
          <ArchStrip />
          <p className="arch__note">{f.how.note}</p>
          <div className="how__grid">
            <Reveal>
              <ExampleProject project={example} />
            </Reveal>
            <Reveal delay={100}>
              <LiveDash />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <NumHead n="03" label={f.sec.services} title={t.home.servicesTitle} lead={t.home.servicesLead}>
            <Link to={p('/services')} className="btn btn--ghost">
              {t.home.servicesCta} <ArrowUpRight className="flip" />
            </Link>
          </NumHead>
          <div className="grid grid-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 70}>
                <Link to={p(`/services/${s.id}`)} className="card card--hover service-card">
                  <span className="service-card__num">0{i + 1}</span>
                  <ServiceIcon icon={s.icon} />
                  <h3>{tr(s.short)}</h3>
                  <p>{tr(s.summary)}</p>
                  <span className="text-link">
                    {t.services.explore} <ArrowUpRight />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={210}>
              <Link to={p('/contact')} className="card card--hover service-card service-card--cta">
                <span className="icon-box">
                  <MessagesSquare />
                </span>
                <h3>{t.services.ctaTitle}</h3>
                <p>{t.services.ctaText}</p>
                <span className="text-link">
                  {t.nav.start} <ArrowUpRight />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 PROCESS */}
      <section className="section" id="process">
        <div className="container">
          <NumHead n="04" label={f.sec.process} title={t.home.processTitle} lead={t.home.processLead} />
          <div className="proc2">
            <ol className="timeline">
              {process.map((s) => (
                <Reveal as="li" key={s.n} className="timeline__item">
                  <span className="timeline__dot" aria-hidden="true" />
                  <span className="timeline__n">
                    {f.team.step} {s.n}
                  </span>
                  <div className="card timeline__card">
                    <h3>{tr(s.title)}</h3>
                    <p>{tr(s.text)}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <div className="proc2__side">
              <Reveal className="card side-card">
                <span className="kicker">{t.home.industriesEyebrow}</span>
                <h3>{t.home.industriesTitle}</h3>
                <ul className="ind-list">
                  {industries.map((ind) => {
                    const I = industryIcons[ind.icon];
                    return (
                      <li key={ind.title.en}>
                        <I />
                        <span>
                          <b>{tr(ind.title)}</b>
                          <small>{tr(ind.text)}</small>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
              <Reveal className="card side-card">
                <span className="kicker">{t.home.whyEyebrow}</span>
                <h3>{t.home.whyTitle}</h3>
                <ul className="check-list">
                  {whyUs.map((w) => (
                    <li key={w.title.en}>
                      <Check />
                      <span>
                        <b>{tr(w.title)}.</b> {tr(w.text)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05 PROJECTS */}
      <section className="section band" id="work">
        <div className="container">
          <NumHead n="05" label={f.sec.work} title={f.work.title} lead={f.work.lead} />
          <ProjectGrid />
        </div>
      </section>

      {/* 06 CAPABILITIES */}
      <section className="section" id="caps">
        <div className="container">
          <NumHead n="06" label={f.sec.caps} title={f.caps.title} lead={f.caps.lead} />
          <Reveal>
            <Pinout />
          </Reveal>
        </div>
      </section>

      {/* 07 LAB */}
      <section className="section" id="lab">
        <div className="container">
          <NumHead n="07" label={f.sec.lab} title={f.lab.title} lead={f.lab.lead} />
          <div className="lab">
            <Reveal>
              <Scope />
            </Reveal>
            <Reveal delay={100}>
              <Terminal />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08 TEAM */}
      <section className="section band" id="team">
        <div className="container">
          <NumHead n="08" label={f.sec.team} title={t.home.teamTitle} lead={t.home.teamLead}>
            <Link to={p('/team')} className="btn btn--ghost">
              {t.home.teamCta} <ArrowUpRight className="flip" />
            </Link>
          </NumHead>
          <div className="team2">
            {team.map((m, i) => (
              <Reveal key={m.id} delay={(i % 4) * 60}>
                <Link to={`${p('/team')}#${m.id}`} className="card card--hover team2__card">
                  <span className="avatar">{m.photo ? <img src={m.photo} alt="" loading="lazy" /> : initials(m.name.en)}</span>
                  <span>
                    <b>{tr(m.name)}</b>
                    <small className="team2__role">{tr(m.role)}</small>
                    <small className="team2__disc">{tr(disciplines[m.discipline])}</small>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 09 FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <NumHead n="09" label={f.sec.faq} title={t.home.faqTitle} center />
          <div className="faq">
            {faqs.map((q) => (
              <details key={q.q.en}>
                <summary>
                  {tr(q.q)}
                  <Plus />
                </summary>
                <p>{tr(q.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10 CONTACT */}
      <section className="section" id="contact">
        <div className="container">
          <Reveal className="contact2">
            <div className="contact2__copy">
              <span className="numlabel">10 / {f.sec.contact}</span>
              <h2>{t.home.ctaTitle}</h2>
              <p>{t.home.ctaText}</p>
              <CopyEmail />
              <div className="btn-row">
                <a href={mailtoUrl(t.contact.subject)} className="btn btn--primary">
                  <Mail /> {t.common.email}
                </a>
                {wa && (
                  <a href={wa} className="btn btn--ghost" target="_blank" rel="noopener">
                    <WhatsAppIcon /> {t.common.whatsappShort}
                  </a>
                )}
                {site.phoneDisplay && (
                  <a href={`tel:${site.phoneDisplay.replace(/\s/g, '')}`} className="btn btn--ghost" dir="ltr">
                    <Phone /> {site.phoneDisplay}
                  </a>
                )}
                <a href={site.social.github} className="btn btn--ghost" target="_blank" rel="noopener">
                  <GitHubIcon /> GitHub
                </a>
              </div>
              <Link to={p('/contact')} className="text-link">
                {t.home.ctaPrimary} <ArrowUpRight />
              </Link>
            </div>
            <div className="contact2__visual" aria-hidden="true">
              <span className="ring ring--1" />
              <span className="ring ring--2" />
              <span className="ring ring--3" />
              <img src="/images/brand/morvex-mark.webp" alt="" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
