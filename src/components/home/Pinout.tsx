import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../i18n';
import { useFx } from '../../i18n/fx';
import { pinout, shortTitle } from '../../data/pinout';

/** Capabilities shown like a chip pinout: pick a block on the left, its pins appear on the right. */
export function Pinout() {
  const { tr, p } = useLang();
  const f = useFx();
  const [bi, setBi] = useState(0);
  const [pi, setPi] = useState<number | null>(null);
  const block = pinout[bi];
  const pin = pi !== null ? block.pins[pi] : null;

  return (
    <div className="pinout">
      <div className="pinout__blocks" role="tablist" aria-label={f.caps.title}>
        {pinout.map((b, i) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={i === bi}
            className="pinout__block"
            onClick={() => (setBi(i), setPi(null))}
          >
            <span className="pinout__num">{String(i + 1).padStart(2, '0')}</span>
            {tr(b.name)}
          </button>
        ))}
      </div>
      <div className="pinout__chip" role="tabpanel">
        <div className="pinout__head">
          <h3>{tr(block.name)}</h3>
          <small>
            {block.pins.length} {f.caps.pins}
          </small>
        </div>
        <div className="pinout__pins" key={block.id}>
          {block.pins.map((pn, i) => (
            <button
              key={pn.code}
              type="button"
              className={`pin${pi === i ? ' is-on' : ''}`}
              aria-pressed={pi === i}
              onMouseEnter={() => setPi(i)}
              onFocus={() => setPi(i)}
              onClick={() => setPi(i)}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className="pin__code">{pn.code}</span>
              <span className="pin__name">{pn.name}</span>
            </button>
          ))}
        </div>
        <div className="pinout__detail" aria-live="polite">
          {pin ? (
            <>
              <b>
                <span className="pin__code">{pin.code}</span> {pin.name}
              </b>
              {pin.text && <p>{tr(pin.text)}</p>}
              {pin.used.length > 0 && (
                <p className="pinout__used">
                  <span>{f.caps.usedIn}:</span>
                  {pin.used.slice(0, 5).map((u) => (
                    <Link key={u.id} to={p(`/projects/${u.id}`)}>
                      {shortTitle(tr(u.title))}
                    </Link>
                  ))}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="muted">{f.caps.pick}</p>
              {block.used.length > 0 && (
                <p className="pinout__used">
                  <span>{f.caps.usedIn}:</span>
                  {block.used.slice(0, 5).map((u) => (
                    <Link key={u.id} to={p(`/projects/${u.id}`)}>
                      {shortTitle(tr(u.title))}
                    </Link>
                  ))}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
