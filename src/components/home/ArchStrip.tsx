import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../../i18n';
import { useFx } from '../../i18n/fx';
import type { Project } from '../../data/types';
import { Img } from '../Img';
import { Reveal } from '../Reveal';

/** Field → controller → connectivity → cloud, as one strip with protocol labels between the nodes. */
export function ArchStrip() {
  const f = useFx();
  return (
    <Reveal className="arch">
      {f.how.nodes.map(([title, text], i) => (
        <div key={title} className="arch__cell">
          <div className={`arch__node${i === 1 || i === 2 ? ' is-core' : ''}`}>
            <b>{title}</b>
            <span>{text}</span>
          </div>
          {i < f.how.nodes.length - 1 && (
            <div className="arch__link" aria-hidden="true">
              <i />
              <small>{f.how.links[i]}</small>
            </div>
          )}
        </div>
      ))}
    </Reveal>
  );
}

const N = 40;
const seed = (base: number, amp: number) => Array.from({ length: N }, (_, i) => base + Math.sin(i / 4) * amp * 0.4);

function Spark({ data, min, max }: { data: number[]; min: number; max: number }) {
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${30 - ((v - min) / (max - min)) * 28 - 1}`).join(' ');
  return (
    <svg className="spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={pts} />
    </svg>
  );
}

/** Demo dashboard fed by a small simulation in the browser (clearly labelled as simulated). */
export function LiveDash() {
  const f = useFx();
  const [series, setSeries] = useState(() => [seed(41.5, 2), seed(1.8, 0.6), seed(86, 3), seed(-58, 4)]);
  const [log, setLog] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let on = false;
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    let k = 0;
    const id = window.setInterval(() => {
      if (!on) return;
      k++;
      setSeries((s) => {
        const next = (arr: number[], target: number, noise: number, lo: number, hi: number) => {
          const last = arr[arr.length - 1];
          const v = Math.max(lo, Math.min(hi, last + (target - last) * 0.15 + (Math.random() - 0.5) * noise));
          return [...arr.slice(1), v];
        };
        const motor = k % 18 < 9 ? 2.4 : 1.1;
        return [next(s[0], 41 + motor, 0.6, 30, 60), next(s[1], motor, 0.25, 0, 4), next(s[2], 87 - (k % 60) * 0.05, 0.3, 0, 100), next(s[3], -57, 3, -90, -30)];
      });
      if (k % 6 === 0) {
        const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
        setLog((l) => [`${time}  ${f.how.events[(k / 6) % f.how.events.length]}`, ...l].slice(0, 3));
      }
    }, 700);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [f]);

  const tiles = [
    { v: series[0], unit: '°C', min: 30, max: 60, d: 1 },
    { v: series[1], unit: 'A', min: 0, max: 4, d: 2 },
    { v: series[2], unit: '%', min: 0, max: 100, d: 0 },
    { v: series[3], unit: 'dBm', min: -90, max: -30, d: 0 },
  ];
  return (
    <div className="dash card" ref={ref}>
      <div className="dash__head">
        <div>
          <b>MRX-DEMO-01</b>
          <small>{f.how.dashSub}</small>
        </div>
        <span className="dash__run">
          <i /> {f.how.run}
        </span>
      </div>
      <div className="dash__tiles">
        {tiles.map((t, i) => (
          <div key={i} className="dash__tile">
            <small>{f.how.tiles[i]}</small>
            <b dir="ltr">
              {t.v[t.v.length - 1].toFixed(t.d)}
              <em>{t.unit}</em>
            </b>
            <Spark data={t.v} min={t.min} max={t.max} />
          </div>
        ))}
      </div>
      <ul className="dash__log" dir="ltr" aria-live="off">
        {log.length === 0 ? <li>{'> '}{f.how.dashTitle}</li> : log.map((l) => <li key={l}>{l}</li>)}
      </ul>
    </div>
  );
}

/** Real project shown next to the demo dashboard. */
export function ExampleProject({ project }: { project: Project }) {
  const { tr, p } = useLang();
  const f = useFx();
  return (
    <Link to={p(`/projects/${project.id}`)} className="example card card--hover">
      <Img src={project.images[0]} alt={tr(project.title)} sizes="(max-width: 980px) 100vw, 50vw" />
      <div className="example__cap">
        <small>{f.how.example}</small>
        <b>{tr(project.title)}</b>
        <ArrowUpRight />
      </div>
    </Link>
  );
}
