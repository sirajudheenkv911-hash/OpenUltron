// Ring-core idea after J.A.R.V.I.S. by Aditya Dewaskar (MIT, see HoloCore.LICENSE).
const TINT: Record<string, string> = { thinking: '#ffb020', speaking: '#ff6a4d' };

export function HoloCore({ phase }: { phase: string }) {
  const ring = (r: number, w: number, dash: string, cls = '', o = 1) => (
    <circle className={cls} cx="100" cy="100" r={r} strokeWidth={w} strokeDasharray={dash} opacity={o} />
  );
  return (
    <svg className={`holo holo-${phase}`} viewBox="0 0 200 200" style={{ color: TINT[phase] ?? '#ff2d3d' }}>
      <defs>
        <radialGradient id="holo-glow">
          <stop offset="0" stopColor="#ffd0c8" />
          <stop offset=".35" stopColor="currentColor" stopOpacity=".85" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      {ring(97, 0.5, '1 0', '', 0.3)}
      {ring(92, 3, '1 8.63', 'spin slow', 0.7)}
      {ring(83, 1.5, '110 20 4 20 4 103', 'back')}
      <g className="spin">
        {[0, 120, 240].map((a) => <path key={a} d="M96 24h8l-4 8z" fill="currentColor" stroke="none" transform={`rotate(${a} 100 100)`} />)}
        {ring(72, 0.8, '2 3', '', 0.8)}
      </g>
      {ring(61, 6, '30 8 12 8', 'back slow', 0.45)}
      {ring(50, 1, '1 0', '', 0.6)}
      <circle className="breathe" cx="100" cy="100" r="46" fill="url(#holo-glow)" stroke="none" />
      {Array.from({ length: 48 }, (_, i) => (
        <path key={i} className="tick" d={`M100 ${i % 4 ? 58 : 55}v4`} strokeWidth="1" transform={`rotate(${i * 7.5} 100 100)`} style={{ animationDelay: `${(i % 6) * 0.12}s` }} />
      ))}
      <text x="100" y="104">J.A.R.V.I.S.</text>
    </svg>
  );
}
