function Dancer({ className, delay = '0s' }) {
  return (
    <g className={className} style={{ animationDelay: delay }}>
      <circle cx="0" cy="-52" r="8" fill="none" stroke="currentColor" strokeWidth="3" />
      <line x1="0" y1="-44" x2="0" y2="-14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <g className="stick-arms">
        <line x1="0" y1="-36" x2="-16" y2="-54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="0" y1="-36" x2="16" y2="-56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="stick-legs">
        <line x1="0" y1="-14" x2="-12" y2="0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="0" y1="-14" x2="11" y2="0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
}

export default function CelebratingStickmen() {
  return (
    <div className="mx-auto mb-2 w-full max-w-sm text-ink" aria-hidden="true">
      <svg viewBox="0 0 320 150" className="h-auto w-full overflow-visible">
        <ellipse cx="160" cy="138" rx="120" ry="8" fill="#eadfd6" />

        <g transform="translate(48 138)">
          <Dancer className="stick-dancer stick-dancer-a" />
        </g>

        <g transform="translate(272 138)">
          <Dancer className="stick-dancer stick-dancer-b" delay="-0.28s" />
        </g>

        <g transform="translate(160 138)">
          <g className="stick-couple">
            <circle cx="-16" cy="-56" r="8" fill="none" stroke="currentColor" strokeWidth="3" />
            <circle cx="16" cy="-56" r="8" fill="none" stroke="currentColor" strokeWidth="3" />
            <line x1="-16" y1="-48" x2="-14" y2="-16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="-48" x2="14" y2="-16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M-14 -34 C-4 -22 4 -22 14 -34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M-14 -28 C-2 -18 2 -18 14 -28" fill="none" stroke="#8b3a4a" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="-14" y1="-16" x2="-20" y2="0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="-14" y1="-16" x2="-6" y2="0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="14" y1="-16" x2="6" y2="0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <line x1="14" y1="-16" x2="20" y2="0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M0 -72 C-4 -78 -2 -84 0 -80 C2 -84 4 -78 0 -72z" fill="#8b3a4a" className="heart-beat" />
          </g>
        </g>

        <g transform="translate(92 28)">
          <g className="stick-confetti">
            <circle r="2.5" fill="#c9a36a" />
          </g>
        </g>
        <g transform="translate(228 36)">
          <g className="stick-confetti stick-confetti-b">
            <circle r="2.5" fill="#8b3a4a" />
          </g>
        </g>
        <g transform="translate(160 18)">
          <g className="stick-confetti stick-confetti-c">
            <circle r="2" fill="#c45b6c" />
          </g>
        </g>
      </svg>
    </div>
  );
}
