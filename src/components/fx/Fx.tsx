import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useFx } from '../../i18n/fx';

/** Types and deletes each word in turn. The server renders the first word, so it reads fine without JS. */
export function Typed({ words, label }: { words: string[]; label: string }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    let n = words[0].length;
    let del = true;
    let timer = 0;
    const tick = () => {
      if (del) {
        n--;
        if (n <= 0) {
          del = false;
          i = (i + 1) % words.length;
        }
      } else {
        n++;
      }
      setText(words[i].slice(0, Math.max(0, n)));
      let wait = del ? 34 : 62;
      if (!del && n >= words[i].length) {
        del = true;
        wait = 1700;
      }
      timer = window.setTimeout(tick, wait);
    };
    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, [words]);
  return (
    <span className="typed">
      <span className="sr-only">
        {label}: {words.join(', ')}
      </span>
      <span aria-hidden="true">
        {text}
        <i className="typed__caret" />
      </span>
    </span>
  );
}

/** Live clock in Egypt's time zone. */
export function Clock({ label }: { label: string }) {
  const [now, setNow] = useState<string>('--:--:--');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="clock">
      <span className="clock__dot" />
      <span>
        <small>{label}</small>
        <b dir="ltr">{now}</b>
      </span>
    </div>
  );
}

/** Counts up from zero the first time the number scrolls into view. Keeps any suffix such as "+". */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : '';
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<string>(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setShown(`0${suffix}`);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        const eased = 1 - Math.pow(1 - k, 3);
        setShown(`${Math.round(target * eased)}${suffix}`);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

/** Circuit traces behind the hero, with pulses running along them. */
export function CircuitBg() {
  const paths = [
    'M-20 120 H180 L230 70 H520 L560 30 H760',
    'M-20 640 H120 L170 590 V420 L210 380 H300',
    'M1460 160 H1240 L1190 210 H960',
    'M1460 520 H1300 L1250 570 V700 L1210 740 H1020',
    'M640 860 V780 L690 730 H900 L940 690 H1100',
    'M40 300 V200 L80 160',
  ];
  return (
    <svg className="circuit" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} className="circuit__trace" />
          <path d={d} className="circuit__pulse" style={{ animationDelay: `${i * -1.7}s` }} />
        </g>
      ))}
      {[
        [230, 70],
        [560, 30],
        [170, 590],
        [1190, 210],
        [1250, 570],
        [690, 730],
        [80, 160],
        [210, 380],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" className="circuit__node" />
      ))}
    </svg>
  );
}

/** Thin progress line at the top of the page and a back-to-top button. */
export function ScrollChrome() {
  const f = useFx();
  const bar = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const k = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
      setShow(window.scrollY > 900);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div className="scroll-bar" ref={bar} aria-hidden="true" />
      <button
        type="button"
        className={`to-top${show ? ' is-on' : ''}`}
        aria-label={f.chrome.toTop}
        tabIndex={show ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp />
      </button>
    </>
  );
}

/** Vertical rail with one dot per home section; the line fills as you scroll. */
export function SectionRail({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(-1);
  const fill = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.4;
      let a = -1;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= mid) a = i;
      });
      setActive(a);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (fill.current) fill.current.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);
  return (
    <nav className="rail" aria-label="Sections">
      <span className="rail__line">
        <span className="rail__fill" ref={fill} />
      </span>
      {items.map((it, i) => (
        <a key={it.id} href={`#${it.id}`} className={`rail__dot${i <= active ? ' is-past' : ''}${i === active ? ' is-active' : ''}`} style={{ top: `${(i / (items.length - 1)) * 100}%` }}>
          <span>{it.label}</span>
        </a>
      ))}
    </nav>
  );
}
