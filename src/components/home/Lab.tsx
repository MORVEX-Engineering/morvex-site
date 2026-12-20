import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../../i18n';
import { useFx } from '../../i18n/fx';
import { site } from '../../config/site';
import { projects } from '../../data/projects';
import { services } from '../../data/services';
import { team } from '../../data/team';

/* ---------------- oscilloscope: PID speed loop ---------------- */

const DT = 0.002;
const T_END = 3;
const T_STEP = 0.15;
const DEFAULTS = { kp: 2.5, ki: 9, kd: 0.04 };

interface Sim {
  y: Float32Array;
  r: Float32Array;
  u: Float32Array;
  overshoot: number;
  settling: number | null;
  sse: number;
}

/** DC motor speed loop: two first-order lags, PID with derivative on measurement and anti-windup. */
function simulate(kp: number, ki: number, kd: number): Sim {
  const n = Math.round(T_END / DT);
  const y = new Float32Array(n);
  const r = new Float32Array(n);
  const u = new Float32Array(n);
  let x = 0;
  let out = 0;
  let integ = 0;
  let prev = 0;
  let dFilt = 0;
  for (let i = 0; i < n; i++) {
    const ref = i * DT >= T_STEP ? 1 : 0;
    const e = ref - out;
    const dRaw = -(out - prev) / DT;
    dFilt += (dRaw - dFilt) * (DT / (DT + 0.01));
    const cmd = kp * e + integ + kd * dFilt;
    const sat = Math.max(-0.5, Math.min(2.5, cmd));
    if (cmd === sat || e > 0 !== cmd - sat > 0) integ += ki * e * DT;
    prev = out;
    x += (DT / 0.32) * (sat - x);
    out += (DT / 0.06) * (x - out);
    y[i] = out;
    r[i] = ref;
    u[i] = sat;
  }
  const s = Math.round(T_STEP / DT);
  let peak = 0;
  let last = s;
  for (let i = s; i < n; i++) {
    if (y[i] > peak) peak = y[i];
    if (Math.abs(y[i] - 1) > 0.02) last = i;
  }
  let tail = 0;
  for (let i = n - 100; i < n; i++) tail += y[i];
  return {
    y,
    r,
    u,
    overshoot: Math.max(0, (peak - 1) * 100),
    settling: last >= n - 50 ? null : (last - s) * DT,
    sse: Math.abs(1 - tail / 100) * 100,
  };
}

export function Scope() {
  const f = useFx();
  const [g, setG] = useState(DEFAULTS);
  const sim = useMemo(() => simulate(g.kp, g.ki, g.kd), [g]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef(1);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#06111d';
      ctx.fillRect(0, 0, w, h);
      // graticule: 10 x 8 divisions
      ctx.strokeStyle = 'rgba(120, 190, 255, 0.10)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo((w * i) / 10 + 0.5, 0);
        ctx.lineTo((w * i) / 10 + 0.5, h);
        ctx.stroke();
      }
      for (let j = 1; j < 8; j++) {
        ctx.beginPath();
        ctx.moveTo(0, (h * j) / 8 + 0.5);
        ctx.lineTo(w, (h * j) / 8 + 0.5);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(120, 190, 255, 0.22)';
      ctx.beginPath();
      ctx.moveTo(w / 2 + 0.5, 0);
      ctx.lineTo(w / 2 + 0.5, h);
      ctx.moveTo(0, h / 2 + 0.5);
      ctx.lineTo(w, h / 2 + 0.5);
      ctx.stroke();

      // value 0 sits one division above the bottom; 1.0 (1000 rpm) is four divisions up
      const Y = (v: number) => h - h / 8 - v * ((h * 4) / 8);
      const n = sim.y.length;
      const upto = Math.max(2, Math.floor(n * progress.current));
      const trace = (arr: Float32Array, color: string, scale = 1, dash: number[] = []) => {
        ctx.beginPath();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        for (let i = 0; i < upto; i += 2) {
          const x = (i / (n - 1)) * w;
          const yy = Y(arr[i] * scale);
          if (i === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      };
      trace(sim.u, 'rgba(59, 149, 255, 0.85)', 0.5);
      trace(sim.r, '#f5b544', 1, [6, 5]);
      ctx.shadowColor = '#22e07a';
      ctx.shadowBlur = 8;
      trace(sim.y, '#22e07a');
      ctx.shadowBlur = 0;
      // trigger marker
      const tx = (Math.round(T_STEP / DT) / (n - 1)) * w;
      ctx.fillStyle = '#f5b544';
      ctx.beginPath();
      ctx.moveTo(tx - 5, 0);
      ctx.lineTo(tx + 5, 0);
      ctx.lineTo(tx, 7);
      ctx.fill();
    };
    progress.current = reduced ? 1 : 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      progress.current = Math.min(1, (t - t0) / 900);
      draw();
      if (progress.current < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => draw());
    ro.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [sim]);

  const sliders: { k: keyof typeof DEFAULTS; label: string; max: number; step: number }[] = [
    { k: 'kp', label: 'Kp', max: 10, step: 0.1 },
    { k: 'ki', label: 'Ki', max: 30, step: 0.5 },
    { k: 'kd', label: 'Kd', max: 0.5, step: 0.01 },
  ];
  return (
    <div className="scope card">
      <div className="scope__head">
        <b>{f.lab.scopeTitle}</b>
        <small dir="ltr">{f.lab.scale}</small>
      </div>
      <canvas ref={canvas} className="scope__screen" role="img" aria-label={`${f.lab.scopeTitle}: ${f.lab.overshoot} ${sim.overshoot.toFixed(1)}%`} />
      <div className="scope__legend">
        <span className="l1">{f.lab.legend[0]}</span>
        <span className="l2">{f.lab.legend[1]}</span>
        <span className="l3">{f.lab.legend[2]}</span>
      </div>
      <div className="scope__metrics">
        <div>
          <small>{f.lab.overshoot}</small>
          <b dir="ltr">{sim.overshoot.toFixed(1)}%</b>
        </div>
        <div>
          <small>{f.lab.settling}</small>
          <b dir="ltr">{sim.settling === null ? f.lab.never : `${sim.settling.toFixed(2)} s`}</b>
        </div>
        <div>
          <small>{f.lab.sse}</small>
          <b dir="ltr">{sim.sse.toFixed(1)}%</b>
        </div>
      </div>
      <div className="scope__sliders">
        {sliders.map((s) => (
          <label key={s.k}>
            <span>
              <b>{s.label}</b>
              <em dir="ltr">{g[s.k].toFixed(2)}</em>
            </span>
            <input type="range" min={0} max={s.max} step={s.step} value={g[s.k]} onChange={(e) => setG((o) => ({ ...o, [s.k]: Number(e.target.value) }))} />
          </label>
        ))}
      </div>
      <p className="scope__hint">
        {f.lab.hint}{' '}
        <button type="button" className="linklike" onClick={() => setG(DEFAULTS)}>
          {f.lab.reset}
        </button>
      </p>
    </div>
  );
}

/* ---------------- serial console ---------------- */

interface Line {
  t: string;
  k: 'sys' | 'in' | 'out' | 'err';
}

export function Terminal() {
  const { tr, p, lang } = useLang();
  const f = useFx();
  const nav = useNavigate();
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState('');
  const [booted, setBooted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const recent = useMemo(() => [...projects.filter((x) => x.featured), ...projects.filter((x) => !x.featured)].slice(0, 8), []);

  // boot log, played once when the console scrolls into view
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduced) {
        setLines(f.term.boot.map((t) => ({ t, k: 'sys' as const })));
        setBooted(true);
        return;
      }
      let i = 0;
      const next = () => {
        setLines((l) => [...l, { t: f.term.boot[i], k: 'sys' }]);
        i++;
        if (i < f.term.boot.length) timer = window.setTimeout(next, 180);
        else setBooted(true);
      };
      next();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [f]);

  useEffect(() => {
    const s = screen.current;
    if (s) s.scrollTop = s.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const [name, ...args] = cmd.split(/\s+/);
    const out: Line[] = [{ t: `$ ${cmd}`, k: 'in' }];
    const say = (t: string, k: Line['k'] = 'out') => out.push({ t, k });
    switch (name.toLowerCase()) {
      case 'help':
        f.term.help.forEach((t) => say(t));
        break;
      case 'about':
        say(lang === 'ar' ? 'MORVEX شركة هندسة وتكنولوجيا متعددة التخصصات مقرها مصر.' : 'MORVEX is a multidisciplinary engineering and technology company based in Egypt.');
        say(lang === 'ar' ? 'إلكترونيات، برمجيات مدمجة، ميكانيكا، سوفت وير وذكاء اصطناعي، كنظام واحد.' : 'Electronics, firmware, mechanics, software and AI, designed as one system.');
        break;
      case 'services':
        say(f.term.servicesHead);
        services.forEach((s, i) => say(`  ${i + 1}. ${tr(s.short)}`));
        break;
      case 'projects':
        say(`${f.term.projectsHead} (${projects.length})`);
        recent.forEach((x, i) => say(`  ${i + 1}. ${tr(x.title)}`));
        say(f.term.projectsFoot);
        break;
      case 'open': {
        const n = parseInt(args[0] ?? '', 10);
        const target = recent[n - 1];
        if (!target) say(f.term.badIndex, 'err');
        else {
          say(`${f.term.opening}: ${tr(target.title)}…`);
          window.setTimeout(() => nav(p(`/projects/${target.id}`)), 500);
        }
        break;
      }
      case 'team':
        say(f.term.teamHead);
        team.forEach((m) => say(`  ${tr(m.name)} — ${tr(m.role)}`));
        break;
      case 'contact':
        say(f.term.contactHead);
        say(`  email     ${site.email}`);
        if (site.phoneDisplay) say(`  whatsapp  ${site.phoneDisplay}`);
        say(`  web       ${site.url}${p('/contact')}`);
        break;
      case 'whoami':
        say(f.term.whoami);
        break;
      case 'date':
        say(new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'full', timeStyle: 'medium' }).format(new Date()));
        break;
      case 'clear':
        setLines([]);
        return;
      default:
        say(`${f.term.unknown} ${name}. ${f.term.tryHelp}`, 'err');
    }
    setLines((l) => [...l, ...out].slice(-80));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(value);
    setValue('');
  };

  return (
    <div className="term card" ref={box}>
      <div className="term__head">
        <span className="term__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <b dir="ltr">{f.lab.termTitle}</b>
        <small>{f.lab.termNote} · UART 115200</small>
      </div>
      <div className="term__screen" ref={screen} dir="ltr" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={`term__line term__line--${l.k}`} dir="auto">
            {l.t}
          </div>
        ))}
        {booted && (
          <form className="term__prompt" onSubmit={submit}>
            <span aria-hidden="true">$</span>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label={f.lab.placeholder}
              placeholder={f.lab.placeholder}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              dir="ltr"
            />
          </form>
        )}
      </div>
      <div className="term__chips">
        {['help', 'about', 'projects', 'team', 'contact'].map((c) => (
          <button key={c} type="button" onClick={() => run(c)} disabled={!booted}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
