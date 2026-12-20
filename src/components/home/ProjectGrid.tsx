import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../../i18n';
import { useFx } from '../../i18n/fx';
import { categories, projects } from '../../data/projects';
import type { Category } from '../../data/types';
import { ProjectCard } from '../Blocks';

const PAGE = 8;

/** Project tabs with counts; the first card in each view is shown wide. */
export function ProjectGrid() {
  const { tr, p } = useLang();
  const f = useFx();
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [limit, setLimit] = useState(PAGE);

  const ordered = useMemo(() => [...projects.filter((x) => x.featured), ...projects.filter((x) => !x.featured)], []);
  const tabs = useMemo(() => {
    const counts = new Map<Category, number>();
    projects.forEach((x) => counts.set(x.category, (counts.get(x.category) ?? 0) + 1));
    return (Object.keys(categories) as Category[]).filter((c) => counts.get(c)).map((c) => ({ c, n: counts.get(c)! }));
  }, []);
  const list = cat === 'all' ? ordered : ordered.filter((x) => x.category === cat);
  const shown = list.slice(0, limit);

  return (
    <>
      <div className="tabs" role="toolbar" aria-label={f.work.title}>
        <button type="button" className="tab" aria-pressed={cat === 'all'} onClick={() => (setCat('all'), setLimit(PAGE))}>
          {f.work.all} <span className="tab__n">{projects.length}</span>
        </button>
        {tabs.map(({ c, n }) => (
          <button key={c} type="button" className="tab" aria-pressed={cat === c} onClick={() => (setCat(c), setLimit(PAGE))}>
            {tr(categories[c])} <span className="tab__n">{n}</span>
          </button>
        ))}
      </div>
      <div className="pgrid" key={cat}>
        {shown.map((pr, i) => (
          <div key={pr.id} className={`pgrid__item${i === 0 ? ' is-wide' : ''}`} style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}>
            <ProjectCard project={pr} feature={i === 0} priority={false} />
          </div>
        ))}
      </div>
      <div className="pgrid__more">
        {list.length > limit && (
          <button type="button" className="btn btn--ghost" onClick={() => setLimit((l) => l + PAGE)}>
            {f.work.more} <span className="tab__n">{list.length - limit}</span>
          </button>
        )}
        <Link to={p('/projects')} className="btn btn--ghost">
          {f.work.full} <ArrowUpRight className="flip" />
        </Link>
      </div>
    </>
  );
}
