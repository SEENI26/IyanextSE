import React, { useEffect, useMemo, useRef, useState } from 'react';
import Stage3D from '../three/Stage3D.jsx';
import { prefersReducedMotion } from '../../lib/env.js';
import { DISHES, MOODS, OVERVIEW, PANELS, STATUS_COLOR, STOPS, TABLES } from '../three/scenes/restaurantTour.js';
import '../../styles/restaurant-tour.css';

// The controls of the restaurant walk-through. The 3D side lives in three/scenes/RestaurantScene.jsx;
// this file holds where the visitor is, what is selected, and the buttons and panels drawn over the canvas.

const MOOD_LABEL = { day: 'Day', evening: 'Evening', night: 'Night' };
const PAD = [['w', 'Forward', '\u2191'], ['a', 'Left', '\u2190'], ['s', 'Backward', '\u2193'], ['d', 'Right', '\u2192']];

function Panel({ title, tag = 'Sample data', onClose, children }) {
  return (
    <aside className="rt-panel" aria-live="polite">
      <header>
        <h3>{title}</h3>
        <button type="button" className="rt-x" aria-label="Close panel" onClick={onClose}>{'\u00D7'}</button>
      </header>
      {children}
      <p className="rt-tag">{tag}</p>
    </aside>
  );
}

const Rows = ({ rows }) => (
  <dl className="rt-rows">
    {rows.map(([k, v, color]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd style={color ? { color } : undefined}>{v}</dd>
      </div>
    ))}
  </dl>
);

export default function RestaurantTour() {
  const still = useMemo(() => prefersReducedMotion(), []);
  const [stop, setStop] = useState('exterior');
  const [mood, setMood] = useState('day');
  const [explore, setExplore] = useState(false);
  const [selection, setSelection] = useState(null);
  const [focus, setFocus] = useState(null);
  const [status, setStatus] = useState({});
  const [resetKey, setResetKey] = useState(0);
  const [veil, setVeil] = useState(false);
  const keys = useRef(new Set());
  const intro = useRef(!still);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const index = STOPS.findIndex((s) => s.id === stop);

  // Keep the current location visible in the navigation when it scrolls sideways on a phone.
  const list = useRef(null);
  useEffect(() => {
    const ol = list.current;
    const li = ol && ol.querySelector('[aria-current]');
    if (li) ol.scrollTo({ left: li.parentElement.offsetLeft - ol.clientWidth / 2 + li.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
  }, [stop, still]);
  const here = index < 0 ? OVERVIEW : STOPS[index];

  const go = (next, panel) => {
    intro.current = false;
    keys.current.clear();
    setFocus(null);
    setSelection(panel ? { type: 'panel', id: panel } : next === 'kitchen' || next === 'billing' ? { type: 'panel', id: next } : null);
    if (next === stop) {
      setResetKey((k) => k + 1);
      return;
    }
    if ((next === 'overview' || stop === 'overview') && !still) {
      // The cutaway and the walk-through are different sets: cover the swap with a short fade.
      setVeil(true);
      timers.current.push(setTimeout(() => {
        setStop(next);
        if (next === 'overview') setExplore(false);
        timers.current.push(setTimeout(() => setVeil(false), 80));
      }, 280));
      return;
    }
    if (next === 'overview') setExplore(false);
    setStop(next);
  };

  const onArrive = (id) => {
    // First visit: after the wide shot of the building, walk in through the door.
    if (intro.current && id === 'exterior') {
      timers.current.push(setTimeout(() => {
        if (!intro.current) return;
        intro.current = false;
        setStop('reception');
      }, 900));
    }
  };

  const onPick = (p) => {
    intro.current = false;
    if (p.type === 'hotspot') go(p.id, PANELS[p.id] ? p.id : null);
    else if (p.type === 'panel') {
      setFocus(null);
      setSelection({ type: 'panel', id: p.id });
    } else if (p.type === 'table') {
      setFocus(null);
      setSelection({ type: 'table', id: p.id });
    } else if (p.type === 'dish' && DISHES[p.key]) {
      setSelection({ type: 'dish', key: p.key });
      setFocus({ type: 'dish', key: p.key });
    }
  };

  const close = () => {
    setSelection(null);
    setFocus(null);
  };

  // Esc leaves the current inspection, then free exploring.
  useEffect(() => {
    if (!selection && !explore) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (selection || focus) close();
      else setExplore(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selection, focus, explore]);

  const tour = { stop, mood, explore, selection, focus, status, resetKey, keys, onPick, onArrive };

  let panel = null;
  if (selection && selection.type === 'panel' && PANELS[selection.id]) {
    const p = PANELS[selection.id];
    panel = (
      <Panel title={p.title} onClose={close}>
        <Rows rows={p.rows} />
        <div className="rt-actions">
          <button type="button" className="rt-btn rt-primary" onClick={() => go(p.next.stop)}>{p.next.label}</button>
        </div>
      </Panel>
    );
  } else if (selection && selection.type === 'table') {
    const t = TABLES.find((x) => x.id === selection.id);
    if (t) {
      const now = status[t.id] || t.status;
      panel = (
        <Panel title={`Table ${String(t.no).padStart(2, '0')}`} onClose={close}>
          <p className="rt-kind">{t.type}</p>
          <Rows rows={[['Capacity', `${t.seats} Persons`], ['Status', now, STATUS_COLOR[now]], ['Current Order', t.order]]} />
          <div className="rt-actions">
            <button type="button" className="rt-btn" onClick={() => setFocus({ type: 'table', id: t.id })}>View Table</button>
            <button
              type="button"
              className="rt-btn rt-primary"
              disabled={now !== 'Available'}
              onClick={() => setStatus((s) => ({ ...s, [t.id]: 'Reserved' }))}
            >
              {now === 'Available' ? 'Reserve Table' : now === 'Reserved' ? 'Reserved' : 'Occupied'}
            </button>
            <button type="button" className="rt-btn" onClick={() => go('dining')}>Back to Dining Hall</button>
          </div>
          {status[t.id] ? <p className="rt-small">Marked as reserved in this demonstration only. Nothing is booked.</p> : null}
        </Panel>
      );
    }
  } else if (selection && selection.type === 'dish') {
    const d = DISHES[selection.key];
    panel = (
      <Panel title={d.name} onClose={close}>
        <Rows rows={[['Price', `\u20B9${d.price}`], ['Category', d.category], ['Availability', 'Available', STATUS_COLOR.Available]]} />
        <div className="rt-actions">
          <button type="button" className="rt-btn" onClick={() => go('food')}>Back to Food Display</button>
        </div>
      </Panel>
    );
  }

  const overlay = (
    <div className="rt-ui" data-mood={mood}>
      <div className="rt-top">
        <div className="rt-loc">
          <span className="rt-pulse" aria-hidden="true" />
          <div>
            <strong>{here.label}</strong>
            <small>{explore ? 'Exploring freely' : here.hint}</small>
          </div>
        </div>
        <div className="rt-tools">
          <div className="rt-seg" role="group" aria-label="Lighting">
            {MOODS.map((m) => (
              <button key={m} type="button" aria-pressed={mood === m} onClick={() => setMood(m)}>{MOOD_LABEL[m]}</button>
            ))}
          </div>
          {stop !== 'overview' ? (
            <>
              <button type="button" className="rt-chip" aria-pressed={explore} onClick={() => { intro.current = false; setFocus(null); if (!explore) setSelection(null); setExplore((v) => !v); }}>
                {explore ? 'Stop exploring' : 'Explore freely'}
              </button>
              <button type="button" className="rt-chip" onClick={() => { intro.current = false; setFocus(null); setResetKey((k) => k + 1); }}>Reset camera</button>
              <button type="button" className="rt-chip" onClick={() => go('overview')}>Overview</button>
            </>
          ) : (
            <button type="button" className="rt-chip rt-chip-on" onClick={() => go('exterior')}>Start the tour</button>
          )}
        </div>
      </div>

      {panel}

      {stop === 'dining' || (selection && selection.type === 'table') ? (
        <ul className="rt-legend" aria-label="Table status colours">
          {Object.entries(STATUS_COLOR).map(([name, color]) => (
            <li key={name}><i style={{ background: color }} />{name}</li>
          ))}
        </ul>
      ) : null}

      {explore ? (
        <div className="rt-explore">
          <p>Drag to look around. Walk with W A S D or the arrow keys. Scroll or pinch to zoom. Esc to stop.</p>
          <div className="rt-pad" aria-label="Walk">
            {PAD.map(([k, label, arrow]) => (
              <button
                key={k}
                type="button"
                aria-label={label}
                data-k={k}
                onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); keys.current.add(k); }}
                onPointerUp={() => keys.current.delete(k)}
                onLostPointerCapture={() => keys.current.delete(k)}
                onPointerCancel={() => keys.current.delete(k)}
                onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') keys.current.add(k); }}
                onKeyUp={() => keys.current.delete(k)}
              >
                {arrow}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <nav className="rt-nav" aria-label="Tour locations">
        <button type="button" className="rt-step" aria-label="Previous location" disabled={index <= 0} onClick={() => go(STOPS[index - 1].id)}>{'\u2039'}</button>
        <ol ref={list}>
          {STOPS.map((s, i) => (
            <li key={s.id} data-done={index >= 0 && i < index ? '' : undefined}>
              <button type="button" aria-current={s.id === stop ? 'step' : undefined} onClick={() => go(s.id)}>
                <span>{i + 1}</span>{s.short || s.label}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="rt-step" aria-label="Next location" disabled={index >= STOPS.length - 1} onClick={() => go(STOPS[Math.max(0, index + 1)].id)}>{'\u203A'}</button>
        <span className="rt-progress" aria-hidden="true"><i style={{ width: `${index < 0 ? 0 : ((index + 1) / STOPS.length) * 100}%` }} /></span>
      </nav>

      <p className="rt-note">Illustrative 3D model. All figures are sample data.</p>
      <div className="rt-veil" data-on={veil ? '' : undefined} aria-hidden="true" />
    </div>
  );

  return (
    <Stage3D scene="restaurant" sceneProps={{ tour }} className="rt-stage rv" overlay={overlay}>
      <p className="rt-fallback">The 3D tour needs WebGL, which this browser does not provide.</p>
    </Stage3D>
  );
}
