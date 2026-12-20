import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ExternalLink, Lock, X } from 'lucide-react';
import { useLang } from '../i18n';
import { useFx } from '../i18n/fx';
import { categories, getProject, groupOf, groups, projects, relatedProjects } from '../data/projects';
import { CtaBand, ProjectCard, ProjectPlaceholder, StatusBadge } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, tr, trl, p } = useLang();
  const fx = useFx();
  const project = getProject(slug);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!project) return <NotFound />;
  const pr = project;
  const facts = [
    { k: t.common.industry, v: tr(pr.industry) },
    { k: t.common.client, v: tr(pr.client) },
    { k: t.common.status, v: t.status[pr.status] },
    { k: pr.region ? t.common.region : t.common.year, v: pr.region ? tr(pr.region) : pr.year ?? '' },
  ].filter((f) => f.v);
  const g = groupOf(pr.category);
  const next = projects[(projects.findIndex((x) => x.id === pr.id) + 1) % projects.length];

  return (
    <>
      <section className="cs-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to={p('/projects')}>{t.nav.projects}</Link>
            <span aria-hidden="true">/</span>
            <Link to={`${p('/projects')}#${g}`}>{tr(groups[g].title)}</Link>
            <span aria-hidden="true">/</span>
            <span>{tr(categories[pr.category])}</span>
          </nav>
          <div className="cs-hero__grid">
            <div style={{ display: 'grid', gap: 20 }}>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <StatusBadge status={pr.status} />
                {pr.limited && (
                  <span className="badge" style={{ color: '#fbbf24' }}>
                    {t.caseStudy.ndaBadge}
                  </span>
                )}
              </div>
              <h1>{tr(pr.title)}</h1>
              <p className="lead">{tr(pr.summary)}</p>
              <dl className="cs-facts">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="cs-hero__media">
              {pr.images[0] ? (
                <Img src={pr.images[0]} alt={tr(pr.title)} eager sizes="(max-width: 980px) 100vw, 50vw" />
              ) : (
                <ProjectPlaceholder project={pr} />
              )}
            </div>
          </div>
          {pr.imageNote && (
            <p className="muted" style={{ fontSize: 13, marginTop: 10, textAlign: 'end' }}>
              {tr(pr.imageNote)}
            </p>
          )}
        </div>
      </section>

      {pr.limited ? (
        <section className="section section--tight">
          <div className="container">
            <Reveal className="card card-pad" style={{ display: 'flex', gap: 18, alignItems: 'flex-start', maxWidth: 820 }}>
              <span className="icon-box">
                <Lock />
              </span>
              <p style={{ color: 'var(--text-2)', fontSize: 16.5 }}>{t.caseStudy.nda}</p>
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="section" style={{ paddingTop: 48 }}>
          <div className="container cs-body">
            <article>
              <Reveal className="cs-block">
                <span className="eyebrow">01</span>
                <h2>{t.caseStudy.challenge}</h2>
                <p>{tr(pr.challenge)}</p>
              </Reveal>
              <Reveal className="cs-block">
                <span className="eyebrow">02</span>
                <h2>{t.caseStudy.solution}</h2>
                <p>{tr(pr.solution)}</p>
              </Reveal>
              {trl(pr.features).length > 0 && (
                <Reveal className="cs-block">
                  <span className="eyebrow">03</span>
                  <h2>{t.caseStudy.features}</h2>
                  <ul className="cs-list">
                    {trl(pr.features).map((f) => (
                      <li key={f}>
                        <CheckCircle2 /> {f}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
              {pr.metrics.length > 0 && (
                <Reveal className="cs-block">
                  <span className="eyebrow">04</span>
                  <h2>{t.caseStudy.results}</h2>
                  <div className="metrics">
                    {pr.metrics.map((m) => (
                      <div key={m.label.en} className="metric">
                        <b dir="ltr">{m.value}</b>
                        <span>{tr(m.label)}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
              {pr.images.length > 1 && (
                <Reveal className="cs-block">
                  <h2>{t.common.gallery}</h2>
                  <div className="gallery">
                    {pr.images.map((img, i) => (
                      <button key={img} onClick={() => setOpen(img)} aria-label={`${tr(pr.title)} — ${i + 1}`}>
                        <Img src={img} alt={`${tr(pr.title)} — ${i + 1}`} sizes="(max-width: 600px) 100vw, 30vw" />
                      </button>
                    ))}
                  </div>
                </Reveal>
              )}
            </article>
            <aside className="cs-aside">
              {pr.tech.length > 0 && (
                <div className="card">
                  <h3>{t.common.tech}</h3>
                  <div className="chips">
                    {pr.tech.map((x) => (
                      <span key={x} className="chip">
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {pr.links && pr.links.length > 0 && (
                <div className="card">
                  <h3>{t.caseStudy.links}</h3>
                  <div className="cs-links">
                    {pr.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener" className="btn btn--ghost btn--sm">
                        {tr(l.label)} <ExternalLink />
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {trl(pr.deliverables).length > 0 && (
                <div className="card">
                  <h3>{t.common.deliverables}</h3>
                  <ul className="check-list" style={{ gap: 10 }}>
                    {trl(pr.deliverables).map((d) => (
                      <li key={d} style={{ fontSize: 14 }}>
                        <CheckCircle2 /> <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Link to={p('/contact')} className="btn btn--primary">
                {t.caseStudy.ctaTitle} <ArrowUpRight className="flip" />
              </Link>
            </aside>
          </div>
        </section>
      )}

      <section className="section section--tight next-wrap">
        <div className="container next-row">
          <Link to={p('/projects')} className="btn btn--ghost">
            <ArrowUpRight className="back-arrow" /> {fx.chrome.allProjects}
          </Link>
          <Link to={p(`/projects/${next.id}`)} className="card card--hover next-proj">
            <span>
              <small>{fx.chrome.nextProject}</small>
              <b>{tr(next.title)}</b>
            </span>
            <ArrowUpRight className="flip" />
          </Link>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t.common.related}</span>
          </div>
          <div className="grid grid-3">
            {relatedProjects(pr).map((r) => (
              <ProjectCard key={r.id} project={r} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={t.caseStudy.ctaTitle} text={t.caseStudy.ctaText} />

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button aria-label={t.common.close} onClick={() => setOpen(null)}>
            <X />
          </button>
          <img src={`${open}.webp`} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
