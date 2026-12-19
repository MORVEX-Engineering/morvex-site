import { useMemo, useState } from 'react';
import { Globe } from 'lucide-react';
import { useLang } from '../i18n';
import { mailtoUrl } from '../config/site';
import { disciplines, initials, team } from '../data/team';
import type { Discipline } from '../data/types';
import { PageHero } from '../components/Blocks';
import { Reveal } from '../components/Reveal';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';

export default function Team() {
  const { t, tr, trl } = useLang();
  const [filter, setFilter] = useState<Discipline | 'all'>('all');
  const present = useMemo(() => (Object.keys(disciplines) as Discipline[]).filter((d) => team.some((m) => m.discipline === d)), []);
  const list = filter === 'all' ? team : team.filter((m) => m.discipline === filter);

  return (
    <>
      <PageHero eyebrow={t.team.eyebrow} title={t.team.title} lead={t.team.lead} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="filters" role="group">
            <button className="filter-btn" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              {t.common.all}
              <span className="count">{team.length}</span>
            </button>
            {present.map((d) => (
              <button key={d} className="filter-btn" aria-pressed={filter === d} onClick={() => setFilter(d)}>
                {tr(disciplines[d])}
              </button>
            ))}
          </div>
          <div className="grid grid-3">
            {list.map((m) => (
              <article key={m.id} id={m.id} className="card t-card" style={{ scrollMarginTop: 100 }}>
                <div className="t-card__top">
                  <span className="avatar">{m.photo ? <img src={m.photo} alt="" /> : initials(m.name.en)}</span>
                  <div>
                    <h3>{tr(m.name)}</h3>
                    <span className="role">{tr(m.role)}</span>
                  </div>
                </div>
                <p>{tr(m.bio)}</p>
                <ul>
                  {trl(m.highlights).slice(0, 3).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="chips">
                  {m.skills.slice(0, 6).map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
                {(m.links.linkedin || m.links.github || m.links.portfolio) && (
                  <div className="t-card__links">
                    {m.links.linkedin && (
                      <a href={m.links.linkedin} target="_blank" rel="noopener" aria-label={`${m.name.en} on LinkedIn`}>
                        <LinkedInIcon />
                      </a>
                    )}
                    {m.links.github && (
                      <a href={m.links.github} target="_blank" rel="noopener" aria-label={`${m.name.en} on GitHub`}>
                        <GitHubIcon />
                      </a>
                    )}
                    {m.links.portfolio && (
                      <a href={m.links.portfolio} target="_blank" rel="noopener" aria-label={`${m.name.en} portfolio`}>
                        <Globe />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band" style={{ gridTemplateColumns: '1fr auto' }}>
            <div>
              <h2>{t.team.joinTitle}</h2>
              <p>{t.team.joinText}</p>
            </div>
            <a href={mailtoUrl('Joining MORVEX — CV')} className="btn btn--primary btn--lg">
              {t.team.joinCta}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
