import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, Layers, PackageCheck, Target } from 'lucide-react';
import { useLang } from '../i18n';
import { whatsappUrl } from '../config/site';
import { getService, services } from '../data/services';
import { getProject } from '../data/projects';
import { process } from '../data/content';
import type { Project } from '../data/types';
import { CtaBand, PageHero, ProjectCard, SectionHead } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { WhatsAppIcon } from '../components/Icons';
import NotFound from './NotFound';

/** the four delivery steps shown on a service page (full list lives on the home page) */
const STEPS = ['01', '02', '04', '07'];

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t, tr, trl, p } = useLang();
  const s = getService(slug);
  if (!s) return <NotFound />;

  const index = services.indexOf(s);
  const related = s.projects.map(getProject).filter((x): x is Project => Boolean(x));
  const others = services.filter((x) => x.id !== s.id);
  const wa = whatsappUrl(`${t.common.waHello} (${tr(s.short)})`);
  const steps = process.filter((x) => STEPS.includes(x.n));

  return (
    <>
      <PageHero
        eyebrow={`${t.services.number} 0${index + 1}`}
        title={tr(s.title)}
        lead={tr(s.summary)}
        crumbs={[
          { to: p('/'), label: t.nav.home },
          { to: p('/services'), label: t.nav.services },
          { to: p(`/services/${s.id}`), label: tr(s.short) },
        ]}
      >
        <div className="btn-row" style={{ marginTop: 8 }}>
          <Link to={p('/contact')} className="btn btn--primary btn--lg">
            {t.home.ctaPrimary} <ArrowUpRight className="flip" />
          </Link>
          {wa && (
            <a href={wa} className="btn btn--wa btn--lg" target="_blank" rel="noopener">
              <WhatsAppIcon /> {t.common.whatsappShort}
            </a>
          )}
        </div>
      </PageHero>

      {/* OVERVIEW + WHAT WE DO */}
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container svc-detail">
          <Reveal className="card card-pad svc-detail__main">
            <ServiceIcon icon={s.icon} />
            <h2>{t.services.overview}</h2>
            <p className="lead" style={{ fontSize: 17 }}>
              {tr(s.intro)}
            </p>
            <h3>{t.services.whatWeDo}</h3>
            <ul className="check-list">
              {trl(s.items).map((x) => (
                <li key={x}>
                  <Check /> <span>{x}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="svc-detail__side">
            <Reveal className="card card-pad svc-box" delay={80}>
              <h3>
                <PackageCheck /> {t.services.deliver}
              </h3>
              <ul className="check-list">
                {trl(s.deliver).map((x) => (
                  <li key={x}>
                    <Check /> <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="card card-pad svc-box" delay={140}>
              <h3>
                <Layers /> {t.services.tech}
              </h3>
              <div className="chips">
                {s.tech.map((x) => (
                  <span key={x} className="chip">
                    {x}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow={t.services.applicationsEyebrow} title={t.services.applications} />
          <div className="grid grid-4">
            {trl(s.applications).map((x, i) => (
              <Reveal key={x} delay={i * 60} className="card svc-app">
                <Target />
                <span>{x}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      {related.length > 0 && (
        <section className="section section--tight">
          <div className="container">
            <SectionHead eyebrow={t.services.examples} title={t.services.projectsTitle}>
              <Link to={p('/projects')} className="btn btn--ghost">
                {t.common.viewAll} <ArrowUpRight className="flip" />
              </Link>
            </SectionHead>
            <div className="grid grid-3">
              {related.map((pr, i) => (
                <Reveal key={pr.id} delay={i * 70}>
                  <ProjectCard project={pr} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOW WE DELIVER */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow={t.home.processEyebrow} title={t.services.processTitle} />
          <div className="process">
            {steps.map((x, i) => (
              <Reveal key={x.n} delay={i * 70} className="card process__step">
                <span className="n">0{i + 1}</span>
                <h3>{tr(x.title)}</h3>
                <p>{tr(x.text)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow={t.nav.services} title={t.services.others} />
          <div className="grid grid-4">
            {others.map((o, i) => (
              <Reveal key={o.id} delay={i * 60}>
                <Link to={p(`/services/${o.id}`)} className="card card--hover service-card">
                  <ServiceIcon icon={o.icon} />
                  <h3>{tr(o.short)}</h3>
                  <p>{tr(o.summary)}</p>
                  <span className="text-link">
                    {t.services.explore} <ArrowUpRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={t.services.ctaTitle} text={t.services.ctaText} />
    </>
  );
}
