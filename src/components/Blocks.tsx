import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BatteryCharging, Bot, Box, ChevronRight, Code, Cpu, HeartPulse, Lock, ScanEye } from 'lucide-react';
import { useLang } from '../i18n';
import { whatsappUrl } from '../config/site';
import type { Category, Project } from '../data/types';
import { categories } from '../data/projects';
import { Img } from './Img';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

export function SectionHead({ eyebrow, title, lead, center, children }: { eyebrow: string; title: ReactNode; lead?: string; center?: boolean; children?: ReactNode }) {
  if (children) {
    return (
      <Reveal className="section-head section-head--row">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </Reveal>
    );
  }
  return (
    <Reveal className={`section-head${center ? ' section-head--center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs, children }: { eyebrow: string; title: ReactNode; lead?: string; crumbs?: { to: string; label: string }[]; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          {crumbs && (
            <nav className="breadcrumb" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c.to} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  {i > 0 && <ChevronRight />}
                  <Link to={c.to}>{c.label}</Link>
                </span>
              ))}
            </nav>
          )}
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

const catIcon: Record<Category, typeof Cpu> = {
  'embedded-iot': Cpu,
  'robotics-automation': Bot,
  'product-mechanical': Box,
  'ai-vision': ScanEye,
  'software-platforms': Code,
  'energy-power': BatteryCharging,
  'medical-rehab': HeartPulse,
};

/** Visual used when a project has no publishable images (blueprint style). */
export function ProjectPlaceholder({ project }: { project: Project }) {
  const Icon = project.limited ? Lock : catIcon[project.category];
  return (
    <div className="blueprint">
      <Icon strokeWidth={1.2} />
      <span>{project.limited ? 'NDA' : project.title.en.split(/[\s—-]+/).slice(0, 2).join(' ')}</span>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const { t } = useLang();
  return <span className={`badge badge--${status}`}>{t.status[status] ?? status}</span>;
}

export function ProjectCard({ project, feature, priority }: { project: Project; feature?: boolean; priority?: boolean }) {
  const { tr, p, t } = useLang();
  const cover = project.images[0];
  return (
    <Link to={p(`/projects/${project.id}`)} className={`card card--hover p-card${feature ? ' p-feature' : ''}`}>
      <div className="p-card__media">
        {cover ? (
          <Img src={cover} alt={tr(project.title)} eager={priority} sizes={feature ? '(max-width: 900px) 100vw, 60vw' : '(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw'} />
        ) : (
          <ProjectPlaceholder project={project} />
        )}
        <StatusBadge status={project.status} />
      </div>
      <div className="p-card__body">
        <span className="p-card__meta">
          {tr(categories[project.category])} · {tr(project.industry)}
        </span>
        <h3>{tr(project.title)}</h3>
        <p>{tr(project.summary)}</p>
        <div className="chips">
          {project.limited ? (
            <span className="chip" style={{ color: '#fbbf24' }}>
              <Lock size={13} /> {t.caseStudy.ndaBadge}
            </span>
          ) : (
            project.tech.slice(0, feature ? 6 : 4).map((x) => (
              <span key={x} className="chip">
                {x}
              </span>
            ))
          )}
        </div>
        <span className="text-link p-card__more">
          {t.common.viewCase} <ArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export function CtaBand({ title, text }: { title?: string; text?: string }) {
  const { t, p } = useLang();
  const wa = whatsappUrl(t.common.waHello);
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal className="cta-band">
          <img className="cta-band__mark" src="/images/brand/morvex-mark-sm.webp" alt="" loading="lazy" />
          <div>
            <h2>{title ?? t.home.ctaTitle}</h2>
            <p>{text ?? t.home.ctaText}</p>
          </div>
          <div className="btn-row">
            <Link to={p('/contact')} className="btn btn--primary btn--lg">
              {t.home.ctaPrimary} <ArrowUpRight className="flip" />
            </Link>
            {wa && (
              <a href={wa} className="btn btn--wa btn--lg" target="_blank" rel="noopener">
                <WhatsAppIcon /> {t.common.whatsappShort}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
