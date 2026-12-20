import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, PackageCheck } from 'lucide-react';
import { useLang } from '../i18n';
import { services } from '../data/services';
import { getProject } from '../data/projects';
import { skillFieldOrder, skillFields, skills } from '../data/skills';
import type { SkillField } from '../data/skills';
import type { Project } from '../data/types';
import { CtaBand, PageHero, SectionHead } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';

function Skills() {
  const { t, tr } = useLang();
  const [field, setField] = useState<SkillField | 'all'>('all');
  const list = field === 'all' ? skills : skills.filter((x) => x.field === field);
  return (
    <section className="section section--tight" id="skills">
      <div className="container">
        <SectionHead eyebrow={t.services.skillsEyebrow} title={t.services.skillsTitle} lead={t.services.skillsLead} />
        <div className="filters" role="group" aria-label={t.services.skillsEyebrow}>
          <button className="filter-btn" aria-pressed={field === 'all'} onClick={() => setField('all')}>
            {t.common.all}
            <span className="count">{skills.length}</span>
          </button>
          {skillFieldOrder.map((f) => (
            <button key={f} className="filter-btn" aria-pressed={field === f} onClick={() => setField(f)}>
              {tr(skillFields[f])}
            </button>
          ))}
        </div>
        <div className="grid grid-4 skills-grid">
          {list.map((x) => (
            <div key={x.name} className="card skill-card">
              <h3>
                <bdi>{x.name}</bdi>
              </h3>
              <span className="skill-card__field">{tr(skillFields[x.field])}</span>
              <p>{tr(x.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const { t, tr, trl, p } = useLang();
  return (
    <>
      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} lead={t.services.lead}>
        <div className="chips" style={{ marginTop: 8 }}>
          {services.map((s) => (
            <Link key={s.id} to={p(`/services/${s.id}`)} className="chip">
              {tr(s.short)}
            </Link>
          ))}
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container" style={{ display: 'grid', gap: 24 }}>
          {services.map((s, i) => {
            const related = s.projects.map(getProject).filter((x): x is Project => Boolean(x)).slice(0, 3);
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
                      {trl(s.items).slice(0, 4).map((x) => (
                        <li key={x}>
                          <Check /> <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="btn-row">
                      <Link to={p(`/services/${s.id}`)} className="btn btn--primary">
                        {t.services.explore} <ArrowUpRight className="flip" />
                      </Link>
                    </div>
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
      <Skills />
      <CtaBand title={t.services.ctaTitle} text={t.services.ctaText} />
    </>
  );
}
