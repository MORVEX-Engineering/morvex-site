import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { useLang } from '../i18n';
import { categories, projects } from '../data/projects';
import type { ArchiveProject, Category } from '../data/types';
import { CtaBand, PageHero, ProjectCard, SectionHead } from '../components/Blocks';

const archiveCats: Record<string, { en: string; ar: string }> = {
  'software-engineering': { en: 'Software', ar: 'البرمجيات' },
  'artificial-intelligence': { en: 'AI', ar: 'الذكاء الاصطناعي' },
  'embedded-systems': { en: 'Embedded', ar: 'الأنظمة المدمجة' },
  'robotics-automation': { en: 'Robotics', ar: 'الروبوتات' },
  'iot-smart-systems': { en: 'IoT', ar: 'إنترنت الأشياء' },
  'automation-industrial-systems': { en: 'Industrial automation', ar: 'الأتمتة الصناعية' },
  'engineering-solutions': { en: 'Engineering', ar: 'حلول هندسية' },
};

function Archive() {
  const { t, tr } = useLang();
  const [items, setItems] = useState<ArchiveProject[] | null>(null);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [limit, setLimit] = useState(24);

  useEffect(() => {
    let alive = true;
    fetch('/data/team-portfolio.json')
      .then((r) => r.json())
      .then((d: ArchiveProject[]) => alive && setItems(d))
      .catch(() => alive && setItems([]));
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!items) return [];
    const needle = q.trim().toLowerCase();
    return items.filter(
      (x) =>
        (cat === 'all' || x.category === cat) &&
        (!needle || `${x.title} ${x.owner} ${x.description}`.toLowerCase().includes(needle)),
    );
  }, [items, q, cat]);

  useEffect(() => setLimit(24), [q, cat]);

  return (
    <section className="section" id="team-portfolio">
      <div className="container">
        <SectionHead eyebrow={t.projects.archiveEyebrow} title={t.projects.archiveTitle} lead={t.projects.archiveLead} />
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 }}>
          <label className="search">
            <Search />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.projects.archiveSearch} aria-label={t.projects.archiveSearch} />
          </label>
          {items && (
            <span className="muted" style={{ fontWeight: 600, fontSize: 14 }}>
              {filtered.length} {t.projects.archiveCount}
            </span>
          )}
        </div>
        <div className="filters" role="group">
          <button className="filter-btn" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
            {t.common.all}
          </button>
          {Object.entries(archiveCats).map(([k, v]) => (
            <button key={k} className="filter-btn" aria-pressed={cat === k} onClick={() => setCat(k)}>
              {tr(v)}
            </button>
          ))}
        </div>
        {!items ? (
          <div className="empty">{t.projects.archiveLoading}</div>
        ) : (
          <>
            <div className="archive grid-2 grid">
              {filtered.slice(0, limit).map((x) => (
                <div key={x.id} className="archive-item">
                  <h4>{x.title}</h4>
                  <span className="who">{x.owner}</span>
                  <p>{x.description}</p>
                  {x.links.length > 0 && (
                    <div className="links">
                      {x.links.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener nofollow">
                          {l.label} <ExternalLink />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {filtered.length > limit && (
              <div style={{ textAlign: 'center', marginTop: 28 }}>
                <button className="btn btn--ghost" onClick={() => setLimit((n) => n + 24)}>
                  {t.projects.archiveMore} ({filtered.length - limit})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default function Projects() {
  const { t, tr } = useLang();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const used = useMemo(() => {
    const counts = new Map<Category, number>();
    projects.forEach((pr) => counts.set(pr.category, (counts.get(pr.category) ?? 0) + 1));
    return counts;
  }, []);
  const list = filter === 'all' ? projects : projects.filter((pr) => pr.category === filter);

  return (
    <>
      <PageHero eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.lead} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="filters" role="group">
            <button className="filter-btn" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              {t.projects.filterAll}
              <span className="count">{projects.length}</span>
            </button>
            {(Object.keys(categories) as Category[])
              .filter((c) => used.has(c))
              .map((c) => (
                <button key={c} className="filter-btn" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                  {tr(categories[c])}
                  <span className="count">{used.get(c)}</span>
                </button>
              ))}
          </div>
          {list.length === 0 ? (
            <div className="empty">{t.projects.empty}</div>
          ) : (
            <div className="grid grid-3">
              {list.map((pr, i) => (
                <ProjectCard key={pr.id} project={pr} priority={i < 3} />
              ))}
            </div>
          )}
        </div>
      </section>
      <Archive />
      <CtaBand />
    </>
  );
}
