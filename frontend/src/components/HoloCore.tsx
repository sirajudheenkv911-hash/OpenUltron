// Cockpit look adapted from ITACHI (MIT, see Cockpit.LICENSE), redrawn as light SVG.
const TINT: Record<string, string> = { thinking: '#ffd27a', speaking: '#7dffd8' };

export function HoloCore({ phase }: { phase: string }) {
  const ring = (r: number, w: number, dash: string, cls = '', o = 1, c?: string) => (
    <circle className={cls} cx="100" cy="100" r={r} strokeWidth={w} strokeDasharray={dash} opacity={o} stroke={c} />
  );
  return (
    <svg className={`holo holo-${phase}`} viewBox="0 0 200 200" style={{ color: TINT[phase] ?? '#38b6ff' }}>
      <defs>
        <radialGradient id="iris">
          <stop offset=".2" stopColor="#000" />
          <stop offset=".55" stopColor="currentColor" />
          <stop offset="1" stopColor="#031a3a" />
        </radialGradient>
      </defs>
      {ring(95, 0.6, '1 0', '', 0.7)}
      {ring(91, 4, '0.8 4.2', '', 0.5)}
      {ring(83, 2, '120 14 200 14 160 14', 'spin slow', 1, '#9fe6ff')}
      {ring(72, 2.5, '50 60 30 90', 'back')}
      {ring(59, 1, '2 2', '', 0.6)}
      {ring(50, 4, '70 24 40 30', 'spin')}
      {ring(42, 1.5, '1 0', '', 0.8)}
      <circle className="breathe" cx="100" cy="100" r="34" fill="url(#iris)" stroke="none" />
      {Array.from({ length: 60 }, (_, i) => <path key={i} d="M100 72v12" strokeWidth=".5" opacity=".6" transform={`rotate(${i * 6} 100 100)`} />)}
      <circle cx="100" cy="100" r="10" fill="#000" stroke="none" />
      <circle cx="100" cy="100" r="2" fill="#fff" stroke="none" />
      <ellipse cx="86" cy="84" rx="8" ry="3.5" fill="#fff" stroke="none" transform="rotate(-32 86 84)" />
    </svg>
  );
}
