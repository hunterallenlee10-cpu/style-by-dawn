// A thin sagging wire with six small bulbs, echoing the real string lights over the shop.
// Used twice only: above the hero rail (on paper) and above the storefront print (on pine).
const W = 1200;
const SAGS = [
  [0, 10, 400, 34, 400, 8],
  [400, 8, 800, 30, 800, 10],
  [800, 10, 1200, 34, 1200, 6],
] as const; // start x,y, control-ish dip, end x,y (drawn as quadratic curves through the dip)

function pointOn(s: (typeof SAGS)[number], t: number) {
  const [x0, y0, , dip, x1, y1] = s;
  const cx = (x0 + x1) / 2;
  const cy = 2 * dip - (y0 + y1) / 2; // control point so the curve's lowest point sits near `dip`
  const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
  const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1;
  return [x, y] as const;
}

export function StringLights({ tone = 'paper', className = '' }: { tone?: 'paper' | 'pine'; className?: string }) {
  const wire = tone === 'paper' ? 'var(--color-line-strong)' : 'var(--color-on-dark-soft)';
  const bulb = 'var(--color-bulb)';
  const d = SAGS.map((s) => {
    const [x0, y0, , dip, x1, y1] = s;
    return `M${x0} ${y0} Q${(x0 + x1) / 2} ${2 * dip - (y0 + y1) / 2} ${x1} ${y1}`;
  }).join(' ');
  const bulbs = SAGS.flatMap((s) => [0.3, 0.7].map((t) => pointOn(s, t)));
  return (
    <svg viewBox={`0 0 ${W} 48`} preserveAspectRatio="xMidYMid meet" className={className} aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke={wire} strokeWidth="1.25" opacity={tone === 'paper' ? 0.7 : 0.45} />
      {bulbs.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={y + 6} stroke={wire} strokeWidth="1.25" opacity={0.7} />
          {tone === 'pine' ? <circle cx={x} cy={y + 11} r="9" fill={bulb} opacity="0.16" /> : null}
          <ellipse cx={x} cy={y + 11} rx="4" ry="5" fill={bulb} />
        </g>
      ))}
    </svg>
  );
}
