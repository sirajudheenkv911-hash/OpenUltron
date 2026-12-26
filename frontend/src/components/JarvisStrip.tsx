import { HoloCore } from './HoloCore';
import { createPortal } from 'react-dom';

type Props = { phase: string; text: string; pilot: boolean; onCore: () => void; onPilot: () => void; onClose: () => void };

/** The assistant's strip: a spinning core, what was heard or said, and Pilot's state. */
export function JarvisStrip({ phase, text, pilot, onCore, onPilot, onClose }: Props) {
  return createPortal(
    <div className={`jx jx-${phase}`}>
      <span className="jx-scan" />
      <span className="jx-tag">SYS // ONLINE</span>
      <button className="jx-core" onClick={onCore} aria-label="Talk">
        <HoloCore phase={phase} />
      </button>
      <div className="jx-mid">
        <b>J.A.R.V.I.S</b>
        <small>{phase.toUpperCase()}</small>
        <p>{text || 'Say a command.'}</p>
        <div className="jx-bars">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * 0.11}s` }} />)}</div>
      </div>
      <div className="jx-side">
        <button onClick={onClose}>✕</button>
        <button onClick={onPilot} className={pilot ? 'on' : ''}>{pilot ? 'PILOT ON' : 'PILOT OFF'}</button>
      </div>
    </div>,
    document.body,
  );
}
