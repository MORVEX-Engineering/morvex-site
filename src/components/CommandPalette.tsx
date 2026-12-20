import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, FileText, FolderKanban, Hash, Search, Wrench } from 'lucide-react';
import { useLang } from '../i18n';
import { useFx } from '../i18n/fx';
import { categories, projects } from '../data/projects';
import { services } from '../data/services';

interface Item {
  group: 'pages' | 'sections' | 'services' | 'projects';
  title: string;
  sub?: string;
  to: string;
  hay: string;
}

const icons = { pages: FileText, sections: Hash, services: Wrench, projects: FolderKanban };

/** Site search: opens with the navbar button, Ctrl/⌘+K or "/". */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, tr, p } = useLang();
  const f = useFx();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const items = useMemo<Item[]>(() => {
    const low = (...s: (string | undefined)[]) => s.filter(Boolean).join(' ').toLowerCase();
    const pages: Item[] = [
      { title: t.nav.home, to: p('/') },
      { title: t.nav.services, to: p('/services') },
      { title: t.nav.projects, to: p('/projects') },
      { title: t.nav.team, to: p('/team') },
      { title: t.nav.about, to: p('/about') },
      { title: t.nav.contact, to: p('/contact') },
    ].map((x) => ({ ...x, group: 'pages' as const, hay: low(x.title) }));
    const sections: Item[] = (
      [
        ['how', f.sec.how],
        ['caps', f.sec.caps],
        ['lab', f.sec.lab],
        ['faq', f.sec.faq],
      ] as const
    ).map(([id, title]) => ({ group: 'sections' as const, title, to: `${p('/')}#${id}`, hay: low(title) }));
    const svc: Item[] = services.map((s) => ({ group: 'services' as const, title: tr(s.short), sub: tr(s.summary), to: p(`/services/${s.id}`), hay: low(s.short.en, s.short.ar, s.tech.join(' ')) }));
    const prj: Item[] = projects.map((x) => ({
      group: 'projects' as const,
      title: tr(x.title),
      sub: `${tr(categories[x.category])} · ${x.tech.slice(0, 3).join(', ')}`,
      to: p(`/projects/${x.id}`),
      hay: low(x.title.en, x.title.ar, x.tech.join(' '), x.industry.en, x.industry.ar, categories[x.category].en),
    }));
    return [...pages, ...sections, ...svc, ...prj];
  }, [t, tr, p, f]);

  const results = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return items.filter((x) => x.group !== 'projects').concat(items.filter((x) => x.group === 'projects').slice(0, 6));
    return items.filter((x) => words.every((w) => x.hay.includes(w))).slice(0, 30);
  }, [q, items]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    if (!open) return;
    setQ('');
    const id = window.setTimeout(() => input.current?.focus(), 20);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = '';
    };
  }, [open]);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  if (!open || typeof document === 'undefined') return null;

  const go = (it: Item | undefined) => {
    if (!it) return;
    onClose();
    nav(it.to);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(results.length - 1, s + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[sel]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  let lastGroup = '';
  return createPortal(
    <div className="cmdk" role="dialog" aria-modal="true" aria-label={f.search.label} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cmdk__panel" onKeyDown={onKey}>
        <div className="cmdk__input">
          <Search />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={f.search.placeholder}
            aria-label={f.search.label}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[sel] ? `cmdk-${sel}` : undefined}
          />
          <kbd>Esc</kbd>
        </div>
        <div className="cmdk__list" id="cmdk-list" role="listbox" ref={list}>
          {results.length === 0 && <p className="cmdk__empty">{f.search.empty}</p>}
          {results.map((it, i) => {
            const head = it.group !== lastGroup ? f.search[it.group] : null;
            lastGroup = it.group;
            const Icon = icons[it.group];
            return (
              <div key={`${it.group}-${it.to}`}>
                {head && <div className="cmdk__group">{head}</div>}
                <button
                  type="button"
                  id={`cmdk-${i}`}
                  data-i={i}
                  role="option"
                  aria-selected={i === sel}
                  className="cmdk__item"
                  onMouseMove={() => setSel(i)}
                  onClick={() => go(it)}
                >
                  <Icon />
                  <span>
                    <b>{it.title}</b>
                    {it.sub && <small>{it.sub}</small>}
                  </span>
                  {i === sel && <CornerDownLeft className="cmdk__enter" />}
                </button>
              </div>
            );
          })}
        </div>
        <div className="cmdk__foot">
          <span>
            <kbd>↵</kbd> {f.search.open}
          </span>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {f.search.move}
          </span>
          <span>
            <kbd>Esc</kbd> {f.search.close}
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
