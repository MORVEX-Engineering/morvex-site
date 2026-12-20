import { Link } from 'react-router-dom';
import { ArrowUpRight, BatteryCharging, Car, Check, CheckCircle2, Factory, GraduationCap, HeartPulse, Hotel, MessagesSquare, Package, Plus, Utensils } from 'lucide-react';
import { useLang } from '../i18n';
import { whatsappUrl } from '../config/site';
import { services } from '../data/services';
import { featuredProjects, groupOf, projects } from '../data/projects';
import { team, initials } from '../data/team';
import { faqs, industries, process, techMarquee, whyUs } from '../data/content';
import { CtaBand, ProjectCard, SectionHead } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';
import { ServiceIcon } from '../components/ServiceIcon';
import { WhatsAppIcon } from '../components/Icons';

const industryIcons = { utensils: Utensils, factory: Factory, car: Car, heart: HeartPulse, battery: BatteryCharging, hotel: Hotel, package: Package, graduation: GraduationCap };

export default function Home() {
  const { t, tr, p } = useLang();
  const wa = whatsappUrl(t.common.waHello);
  // lead + two more engineering projects + one software project, so both sides of the portfolio show
  const eng = featuredProjects.filter((pr) => groupOf(pr.category) === 'engineering');
  const sw = featuredProjects.filter((pr) => groupOf(pr.category) === 'software');
  const [lead, ...restEng] = eng;
  const rest = [...restEng.slice(0, 2), ...sw.slice(0, 1)];
  const stats = [
    { v: String(projects.length), l: t.home.statsProjects },
    { v: String(team.length), l: t.home.statsTeam },
    { v: String(services.length), l: t.home.statsDisciplines },
    { v: '180+', l: t.home.statsPortfolio },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">{t.home.eyebrow}</span>
            <h1>
              {t.home.h1a} <span className="grad-text">{t.home.h1b}</span>
            </h1>
            <p className="lead">{t.home.lead}</p>
            <div className="btn-row">
              <Link to={p('/contact')} className="btn btn--primary btn--lg">
                {t.home.ctaPrimary} <ArrowUpRight className="flip" />
              </Link>
              <Link to={p('/projects')} className="btn btn--ghost btn--lg">
                {t.home.ctaSecondary}
              </Link>
              {wa && (
                <a href={wa} className="btn btn--wa btn--lg" target="_blank" rel="noopener">
                  <WhatsAppIcon /> {t.common.whatsappShort}
                </a>
              )}
            </div>
            <div className="hero__proof">
              {[t.home.proof1, t.home.proof2, t.home.proof3].map((x) => (
                <span key={x}>
                  <CheckCircle2 /> {x}
                </span>
              ))}
            </div>
          </div>
          <div className="showcase" aria-hidden="true">
            <div className="showcase__main">
              <Img src="/images/projects/pager-1" alt="" eager sizes="(max-width: 980px) 90vw, 45vw" />
            </div>
            <div className="showcase__float showcase__float--a">
              <Img src="/images/projects/bms-1" alt="" eager sizes="25vw" />
            </div>
            <div className="showcase__float showcase__float--b">
              <Img src="/images/projects/headlamp-1" alt="" eager sizes="20vw" />
            </div>
            <div className="showcase__label showcase__label--top">
              <span className="dot" />
              <span>
                {t.home.liveLabel}
                <small>{t.home.liveSub}</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...techMarquee, ...techMarquee].map((x, i) => (
            <span key={i} className="marquee__item">
              {x}
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="section section--tight">
        <div className="container">
          <Reveal className="stats">
            {stats.map((s) => (
              <div key={s.l} className="stat">
                <span className="stat__value grad-text">{s.v}</span>
                <span className="stat__label">{s.l}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <SectionHead eyebrow={t.home.servicesEyebrow} title={t.home.servicesTitle} lead={t.home.servicesLead}>
            <Link to={p('/services')} className="btn btn--ghost">
              {t.home.servicesCta} <ArrowUpRight className="flip" />
            </Link>
          </SectionHead>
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
              <Link to={p('/contact')} className="card card--hover service-card" style={{ background: 'linear-gradient(160deg, rgba(56,212,255,.14), rgba(31,123,255,.06))', borderColor: 'rgba(56,212,255,.35)' }}>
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

      {/* WORK */}
      <section className="section" id="work">
        <div className="container">
          <SectionHead eyebrow={t.home.workEyebrow} title={t.home.workTitle} lead={t.home.workLead}>
            <Link to={p('/projects')} className="btn btn--ghost">
              {t.common.viewAll} <ArrowUpRight className="flip" />
            </Link>
          </SectionHead>
          {lead && (
            <Reveal style={{ marginBottom: 20 }}>
              <ProjectCard project={lead} feature />
            </Reveal>
          )}
          <div className="grid grid-3 trim-odd">
            {rest.slice(0, 3).map((pr, i) => (
              <Reveal key={pr.id} delay={i * 80}>
                <ProjectCard project={pr} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow={t.home.industriesEyebrow} title={t.home.industriesTitle} />
          <div className="grid grid-4">
            {industries.map((ind, i) => {
              const I = industryIcons[ind.icon];
              return (
                <Reveal key={ind.title.en} delay={(i % 4) * 60} className="card industry">
                  <span className="icon-box">
                    <I />
                  </span>
                  <div>
                    <h3>{tr(ind.title)}</h3>
                    <p>{tr(ind.text)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" id="process">
        <div className="container">
          <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} lead={t.home.processLead} />
          <div className="process">
            {process.map((s, i) => (
              <Reveal key={s.n} delay={(i % 4) * 70} className="card process__step">
                <span className="n">{s.n}</span>
                <h3>{tr(s.title)}</h3>
                <p>{tr(s.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 28 }}>
              <span className="eyebrow">{t.home.whyEyebrow}</span>
              <h2>{t.home.whyTitle}</h2>
            </div>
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
          <Reveal className="media-frame" delay={120} style={{ aspectRatio: '4 / 3.4' }}>
            <Img src="/images/projects/headlamp-3" alt={tr({ en: 'Adaptive headlamp gear mechanism — CAD inspection view', ar: 'آلية تروس الكشاف المتكيف — عرض فحص CAD' })} />
          </Reveal>
        </div>
      </section>

      {/* TEAM PREVIEW */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow={t.home.teamEyebrow} title={t.home.teamTitle} lead={t.home.teamLead}>
            <Link to={p('/team')} className="btn btn--ghost">
              {t.home.teamCta} <ArrowUpRight className="flip" />
            </Link>
          </SectionHead>
          <Reveal className="team-strip">
            {team.map((m) => (
              <Link key={m.id} to={`${p('/team')}#${m.id}`} className="team-pill">
                <span className="avatar">{initials(m.name.en)}</span>
                <span>
                  <b>{tr(m.name)}</b>
                  <small>{tr(m.role)}</small>
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t.home.faqEyebrow} title={t.home.faqTitle} center />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q.en}>
                <summary>
                  {tr(f.q)}
                  <Plus />
                </summary>
                <p>{tr(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
