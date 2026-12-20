import { useEffect, useRef, useState } from 'react';
import { useFx } from '../../i18n/fx';
import type { BoardHandle } from './board-scene';

/** Hero 3D board. The server renders the frame and caption; three.js loads after hydration. */
export function Board3D() {
  const f = useFx();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [tip, setTip] = useState<{ id: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let handle: BoardHandle | null = null;
    let alive = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Pull the board apart as it scrolls up past the middle of the screen,
    // so it starts assembled wherever it sits in the layout (side or stacked).
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = Math.min(vh * 0.5, r.top + r.height / 2 + window.scrollY);
      handle?.setExplode((start - (r.top + r.height / 2)) / (vh * 0.4));
    };
    import('./board-scene')
      .then(({ createBoard }) => {
        if (!alive) return;
        handle = createBoard({
          canvas,
          reducedMotion: reduced,
          onHover: (id, x, y) => setTip(id ? { id, x, y } : null),
        });
        setState('ready');
        onScroll();
      })
      .catch(() => alive && setState('failed'));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      alive = false;
      window.removeEventListener('scroll', onScroll);
      handle?.dispose();
    };
  }, []);

  const info = tip ? f.board[tip.id] : null;
  return (
    <div className={`board3d board3d--${state}`} ref={wrapRef}>
      <div className="board3d__stage">
        <canvas ref={canvasRef} aria-hidden="true" />
        {state === 'loading' && <span className="board3d__loading">{f.hero.boardLoading}</span>}
        {state === 'failed' && <img className="board3d__fallback" src="/images/projects/remi-1.webp" alt="" loading="lazy" />}
        {info && tip && (
          <div className="board3d__tip" style={{ left: tip.x, top: tip.y }} role="status">
            <b>{info[0]}</b>
            <span>{info[1]}</span>
          </div>
        )}
      </div>
      <p className="board3d__hint">{f.hero.boardHint}</p>
      <p className="board3d__note">{f.hero.boardNote}</p>
    </div>
  );
}
