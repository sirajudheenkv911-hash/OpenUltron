import { createPortal } from 'react-dom';

type Props = { phase: string; text: string; pilot: boolean; onCore: () => void; onPilot: () => void; onClose: () => void };

/** The assistant's strip: a spinning core, what was heard or said, and Pilot's state. */
export function JarvisStrip({ phase, text, pilot, onCore, onPilot, onClose }: Props) {
  return createPortal(
    <div className={`jx jx-${phase}`}>
      <button className="jx-core" onClick={onCore} aria-label="Talk">
        <svg viewBox="0 0 100 100">
          <circle className="a" cx="50" cy="50" r="46" strokeDasharray="60 12 8 12" />
          <circle className="b" cx="50" cy="50" r="37" strokeDasharray="2 5" />
          <circle className="c" cx="50" cy="50" r="28" strokeDasharray="44 20" />
          <circle className="d" cx="50" cy="50" r="12" />
        </svg>
      </button>
      <div className="jx-mid">
        <b>J.A.R.V.I.S</b>
        <small>{phase.toUpperCase()}</small>
        <p>{text || 'Say a command.'}</p>
        <div className="jx-bars">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * 0.11}s` }} />)}</div>
      </div>
      <div className="jx-side">
        <button onClick={onClose}>✕</button>
        <button onClick={onPilot} className={pilot ? 'on' : ''}>PILOT</button>
      </div>
    </div>,
    document.body,
  );
}
