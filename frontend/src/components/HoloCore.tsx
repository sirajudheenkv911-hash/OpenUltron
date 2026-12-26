// Look adapted from J.A.R.V.I.S. by Aditya Dewaskar (MIT, see HoloCore.LICENSE),
// redrawn as light SVG so phones don't run its 3D effects.
const TINT: Record<string, string> = { listening: '#19d8d2', thinking: '#f0a93c', speaking: '#3ef2a8' };

export function HoloCore({ phase }: { phase: string }) {
  const ring = (r: number, w: number, dash: string, cls = '', o = 1) => (
    <circle className={cls} cx="100" cy="100" r={r} strokeWidth={w} strokeDasharray={dash} opacity={o} />
  );
  return (
    <svg className={`holo holo-${phase}`} viewBox="0 0 200 200" style={{ color: TINT[phase] ?? '#00e5ff' }}>
      {ring(96, 0.6, '1 0', '', 0.35)}
      {ring(90, 5, '1 6', 'spin', 0.6)}
      {ring(79, 2, '90 30 20 30', 'back')}
      {ring(68, 7, '46 8', 'spin slow', 0.3)}
      {ring(56, 1, '3 4', 'back')}
      {ring(44, 3, '1 0', 'breathe')}
      <circle className="breathe" cx="100" cy="100" r="30" fill="currentColor" fillOpacity="0.18" stroke="none" />
      <text x="100" y="104">J.A.R.V.I.S.</text>
    </svg>
  );
}
