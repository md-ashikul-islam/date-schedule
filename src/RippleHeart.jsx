const HEART =
  'M60 92C22 68 16 42 32 26c10-10 18-5 28 8 10-13 18-18 28-8 16 16 10 42-28 66z';

export default function RippleHeart() {
  return (
    <div className="relative mx-auto h-24 w-24 sm:h-36 sm:w-36" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={HEART}
            fill="none"
            stroke="#c45b6c"
            strokeWidth="2.2"
            className="heart-ripple"
            style={{ animationDelay: `${i * 0.75}s` }}
          />
        ))}
        <path d={HEART} fill="#8b3a4a" className="heart-beat" />
        <path d="M48 42c4-6 10-4 12 2-6 2-10 6-12-2z" fill="#f7d4d4" />
      </svg>
    </div>
  );
}
