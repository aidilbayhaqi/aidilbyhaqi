import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../lib/lang.jsx';
import { prefersReducedMotion } from '../lib/motion.js';
import { designs, layerLabels } from '../designs.js';
import { portfolio } from '../content.js';

const W = 176, H = 58;
const key = (a, b) => `${a}>${b}`;

function edgePath(a, b) {
  if (Math.abs(a.x - b.x) < 40) {
    const s = a.y < b.y ? 1 : -1;
    const y1 = a.y + s * H / 2, y2 = b.y - s * H / 2;
    return `M${a.x},${y1} C${a.x},${(y1 + y2) / 2} ${b.x},${(y1 + y2) / 2} ${b.x},${y2}`;
  }
  const s = a.x < b.x ? 1 : -1;
  const x1 = a.x + s * W / 2, x2 = b.x - s * W / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1},${a.y} C${mx},${a.y} ${mx},${b.y} ${x2},${b.y}`;
}

function Diagram({ design, step, t }) {
  const byId = useMemo(() => Object.fromEntries(design.nodes.map((n) => [n.id, n])), [design]);
  const activeEdges = new Set((design.steps[step]?.edges ?? []).map(([a, b]) => key(a, b)));
  const activeNodes = new Set((design.steps[step]?.edges ?? []).flat());
  return (
    <svg className="dg" viewBox="0 0 1000 640" role="img" aria-label={`${t(design.name)}: ${t(design.summary)}`}>
      <defs>
        <marker id={`arr-${design.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="dg-arrowhead" />
        </marker>
      </defs>
      {design.edges.map(([a, b]) => {
        const on = activeEdges.has(key(a, b));
        return (
          <path
            key={key(a, b)}
            d={edgePath(byId[a], byId[b])}
            className={`dg-edge${on ? ' is-on' : ''}`}
            markerEnd={`url(#arr-${design.id})`}
          />
        );
      })}
      {design.nodes.map((n) => {
        const on = activeNodes.has(n.id);
        return (
          <g key={n.id} className={`dg-node layer-${n.layer}${on ? ' is-on' : ''}`} transform={`translate(${n.x - W / 2},${n.y - H / 2})`}>
            <rect width={W} height={H} rx={n.layer === 'actor' ? 29 : 8} />
            <text x={W / 2} y={n.sub ? 25 : 34} textAnchor="middle" className="dg-label">{t(n.label)}</text>
            {n.sub && <text x={W / 2} y={43} textAnchor="middle" className="dg-sub">{t(n.sub)}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export default function DesignLab() {
  const { t } = useLang();
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(0);
  const design = designs[tab];
  const total = design.steps.length;

  useEffect(() => { setStep(0); setPlaying(false); }, [tab]);
  useEffect(() => {
    if (!playing) return undefined;
    timer.current = window.setTimeout(() => {
      if (step < total - 1) setStep((s) => s + 1); else setPlaying(false);
    }, prefersReducedMotion() ? 4200 : 3200);
    return () => window.clearTimeout(timer.current);
  }, [playing, step, total]);

  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (tab + (e.key === 'ArrowRight' ? 1 : -1) + designs.length) % designs.length;
    setTab(next);
    document.getElementById(`dtab-${designs[next].id}`)?.focus();
  };

  const layers = [...new Set(design.nodes.map((n) => n.layer))];

  return (
    <div className="lab">
      <div className="lab-tabs" role="tablist" aria-label={t(portfolio.designTitle)} onKeyDown={onTabKey}>
        {designs.map((d, i) => (
          <button
            key={d.id}
            id={`dtab-${d.id}`}
            role="tab"
            type="button"
            aria-selected={tab === i}
            aria-controls={`dpanel-${d.id}`}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
          >
            {t(d.name)}
          </button>
        ))}
      </div>

      <div className="lab-panel" role="tabpanel" id={`dpanel-${design.id}`} aria-labelledby={`dtab-${design.id}`}>
        <p className="lab-summary">{t(design.summary)}</p>
        <div className="lab-grid">
          <div className="lab-canvas">
            <p className="lab-hint">{t({ id: 'Geser diagram ke samping untuk melihat semuanya.', en: 'Swipe the diagram sideways to see all of it.' })}</p>
            <div className="lab-scroll"><Diagram design={design} step={step} t={t} /></div>
            <ul className="lab-legend">
              {layers.map((l) => <li key={l} className={`lg-${l}`}>{t(layerLabels[l])}</li>)}
            </ul>
          </div>
          <aside className="lab-side">
            <div className="lab-controls">
              <button type="button" className="btn btn-gold btn-sm" onClick={() => { if (!playing && step === total - 1) setStep(0); setPlaying((p) => !p); }}>
                {playing ? t(portfolio.pause) : t(portfolio.play)}
              </button>
              <button type="button" className="icon-btn" aria-label={t(portfolio.stepPrev)} disabled={step === 0} onClick={() => { setPlaying(false); setStep((s) => Math.max(0, s - 1)); }}>‹</button>
              <button type="button" className="icon-btn" aria-label={t(portfolio.stepNext)} disabled={step === total - 1} onClick={() => { setPlaying(false); setStep((s) => Math.min(total - 1, s + 1)); }}>›</button>
            </div>
            <ol className="lab-steps">
              {design.steps.map((s, i) => (
                <li key={i} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
                  <button type="button" onClick={() => { setPlaying(false); setStep(i); }} aria-current={i === step ? 'step' : undefined}>
                    <span className="lab-n">{i + 1}</span>
                    <span>{t(s.text)}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="lab-decisions">
              <h3>{t(portfolio.principlesLabel)}</h3>
              <ul>{design.decisions.map((d) => <li key={t(d)}>{t(d)}</li>)}</ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
