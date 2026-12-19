import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, PackageCheck } from 'lucide-react';
import { useLang } from '../i18n';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { CtaBand, PageHero } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';

export default function Services() {
  const { t, tr, trl, p } = useLang();
  return (
    <>
      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} lead={t.services.lead}>
        <div className="chips" style={{ marginTop: 8 }}>
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip">
              {tr(s.short)}
            </a>
          ))}
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container" style={{ display: 'grid', gap: 24 }}>
          {services.map((s, i) => {
            const related = projects.filter((pr) => s.categories.includes(pr.category)).slice(0, 3);
            return (
              <Reveal key={s.id} id={s.id} className="card" style={{ scrollMarginTop: 100 }}>
                <div className="card-pad" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)', gap: 40 }} data-svc>
                  <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
                    <span className="muted" style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                      0{i + 1}
                    </span>
                    <ServiceIcon icon={s.icon} />
                    <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)' }}>{tr(s.title)}</h2>
                    <p className="lead" style={{ fontSize: 16.5 }}>
                      {tr(s.summary)}
                    </p>
                    <ul className="check-list">
                      {trl(s.items).map((x) => (
                        <li key={x}>
                          <Check /> <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
                    <div className="card" style={{ padding: 22, background: 'rgba(56,212,255,.04)' }}>
                      <h3 style={{ fontSize: '1rem', marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
                        <PackageCheck size={18} color="var(--cyan)" /> {t.services.deliver}
                      </h3>
                      <ul className="check-list" style={{ gap: 10 }}>
                        {trl(s.deliver).map((x) => (
                          <li key={x} style={{ fontSize: 14.5 }}>
                            <Check /> <span>{x}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {related.length > 0 && (
                      <div style={{ display: 'grid', gap: 10 }}>
                        <span className="eyebrow">{t.services.examples}</span>
                        {related.map((pr) => (
                          <Link key={pr.id} to={p(`/projects/${pr.id}`)} className="text-link" style={{ color: 'var(--text)', fontWeight: 600 }}>
                            {tr(pr.title)} <ArrowUpRight color="var(--cyan)" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand title={t.services.ctaTitle} text={t.services.ctaText} />
    </>
  );
}
