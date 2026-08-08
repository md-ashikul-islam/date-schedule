export function RoseMark({ className = 'w-28 h-28' }) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <ellipse cx="70" cy="128" rx="26" ry="6" fill="#3a2428" opacity="0.12" />
      <path d="M70 58c-18 22-22 46-8 62 8-18 20-18 28 0 12-16 8-40-8-62z" fill="#3d5c4a" />
      <path d="M54 92c-16 2-24 12-22 20 10-2 18-2 24 4 2-10 4-18-2-24z" fill="#4f735e" />
      <path d="M86 94c16 2 24 12 22 20-10-2-18-2-24 4-2-10-4-18 2-24z" fill="#4f735e" />
      <g className="sway origin-bottom">
        <circle cx="70" cy="52" r="28" fill="#7a3045" />
        <circle cx="58" cy="48" r="16" fill="#9a4458" />
        <circle cx="80" cy="46" r="14" fill="#8b3a4a" />
        <circle cx="70" cy="58" r="13" fill="#c45b6c" />
        <circle cx="70" cy="50" r="7" fill="#f0d2c4" />
      </g>
    </svg>
  );
}

export function HeartMark({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 32 28" className={`${className} sway`} aria-hidden="true">
      <path
        d="M16 26C4 18 2 10 8 5c4-3.5 7-1.5 8 2 1-3.5 4-5.5 8-2 6 5 4 13-8 21z"
        fill="#8b3a4a"
      />
    </svg>
  );
}

export function TicketArt() {
  return (
    <svg viewBox="0 0 88 64" className="h-14 w-20" aria-hidden="true">
      <rect x="4" y="10" width="80" height="44" rx="6" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <path d="M4 24h80" stroke="#9a5b63" strokeWidth="6" />
      <circle cx="4" cy="32" r="5" fill="#efeae3" />
      <circle cx="84" cy="32" r="5" fill="#efeae3" />
      <rect x="18" y="34" width="28" height="5" rx="2" fill="#2b2622" />
      <rect x="18" y="43" width="16" height="4" rx="2" fill="#9a5b63" />
    </svg>
  );
}

export function CouchArt() {
  return (
    <svg viewBox="0 0 88 64" className="h-14 w-20" aria-hidden="true">
      <rect x="10" y="28" width="68" height="22" rx="8" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <rect x="16" y="18" width="24" height="16" rx="6" fill="#efeae3" stroke="#2b2622" strokeWidth="2" />
      <rect x="48" y="18" width="24" height="16" rx="6" fill="#efeae3" stroke="#2b2622" strokeWidth="2" />
      <rect x="8" y="44" width="10" height="10" rx="2" fill="#2b2622" />
      <rect x="70" y="44" width="10" height="10" rx="2" fill="#2b2622" />
      <path d="M30 34c8-10 24-8 28 2" fill="#9a5b63" opacity="0.85" />
    </svg>
  );
}

export function PlateArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-14 w-14" aria-hidden="true">
      <circle cx="36" cy="38" r="24" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <circle cx="36" cy="38" r="14" fill="#efeae3" stroke="#2b2622" strokeWidth="1.5" />
      <circle cx="36" cy="38" r="5" fill="#9a5b63" />
      <path d="M56 16l8 10M60 13l6 11" stroke="#2b2622" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BowlArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-12 w-12" aria-hidden="true">
      <path d="M14 40c2-16 10-26 22-26s20 10 22 26z" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <ellipse cx="36" cy="44" rx="24" ry="12" fill="#efeae3" stroke="#2b2622" strokeWidth="2" />
      <path d="M26 22c6 8 4 16 1 22M46 20c-5 10-2 18 2 24" stroke="#2b2622" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function PizzaArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-12 w-12" aria-hidden="true">
      <path d="M14 18l22 44L58 18z" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="30" cy="32" r="4" fill="#9a5b63" />
      <circle cx="42" cy="30" r="3" fill="#2b2622" />
      <circle cx="36" cy="42" r="3.5" fill="#9a5b63" />
    </svg>
  );
}

export function SteakArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-12 w-12" aria-hidden="true">
      <ellipse cx="36" cy="40" rx="24" ry="16" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <ellipse cx="36" cy="40" rx="12" ry="8" fill="#9a5b63" />
      <path d="M50 18l4 18" stroke="#2b2622" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BurgerArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-12 w-12" aria-hidden="true">
      <path d="M16 32c0-14 10-20 20-20s20 6 20 20z" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <rect x="14" y="34" width="44" height="7" rx="3" fill="#9a5b63" />
      <rect x="14" y="43" width="44" height="7" rx="3" fill="#2b2622" />
      <rect x="14" y="52" width="44" height="8" rx="3" fill="#efeae3" stroke="#2b2622" strokeWidth="1.5" />
    </svg>
  );
}

export function SushiArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-12 w-12" aria-hidden="true">
      <ellipse cx="26" cy="44" rx="14" ry="9" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" />
      <path d="M14 42c4-8 16-12 24-6" fill="#9a5b63" />
      <rect x="42" y="28" width="18" height="24" rx="5" fill="#efeae3" stroke="#2b2622" strokeWidth="2" />
      <rect x="46" y="33" width="10" height="14" rx="3" fill="#9a5b63" />
    </svg>
  );
}

export function SparkArt() {
  return (
    <svg viewBox="0 0 72 72" className="h-12 w-12" aria-hidden="true">
      <path d="M36 8l5 20 20 5-20 5-5 20-5-20-20-5 20-5z" fill="#f4eee7" stroke="#2b2622" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="36" cy="36" r="4" fill="#9a5b63" />
    </svg>
  );
}
