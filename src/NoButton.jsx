import { useRef, useState } from 'react';

const DESKTOP_JUMP = 88;
const COMPACT_W = 92;
const PADDING = 12;
const DIRECTIONS = [
  { x: 1, y: 0 },
  { x: 0, y: -1 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
];

const btnClass =
  'inline-flex h-[52px] min-w-[5.75rem] shrink-0 items-center justify-center rounded-full border border-rose/30 bg-white px-7 text-[15px] font-medium text-ink-soft';

export default function NoButton({ onHint }) {
  const btnRef = useRef(null);
  const jumpIndex = useRef(0);
  const escapedRef = useRef(false);
  const [escaped, setEscaped] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ w: COMPACT_W, h: 52 });

  function limits(w, h) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    return {
      minX: PADDING,
      minY: PADDING,
      maxX: Math.max(PADDING, width - w - PADDING),
      maxY: Math.max(PADDING, height - h - PADDING),
    };
  }

  function jumpDistance(dir, isMobile) {
    if (!isMobile) return DESKTOP_JUMP;
    if (dir.x !== 0) return Math.round(window.innerWidth * 0.55);
    return Math.round(window.innerHeight * 0.32);
  }

  function jump(e) {
    e.preventDefault();
    e.stopPropagation();

    const el = btnRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;
    const w = isMobile ? COMPACT_W : rect.width || size.w;
    const h = rect.height || size.h;
    const dir = DIRECTIONS[jumpIndex.current % DIRECTIONS.length];
    jumpIndex.current += 1;
    const jumpPx = jumpDistance(dir, isMobile);
    const box = limits(w, h);

    const startX = escapedRef.current ? pos.x : rect.left + (rect.width - w) / 2;
    const startY = escapedRef.current ? pos.y : rect.top;

    const next = {
      x: Math.min(Math.max(startX + dir.x * jumpPx, box.minX), box.maxX),
      y: Math.min(Math.max(startY + dir.y * jumpPx, box.minY), box.maxY),
    };

    setSize({ w, h });
    setPos(next);

    if (!escapedRef.current) {
      escapedRef.current = true;
      setEscaped(true);
      onHint?.();
    }
  }

  return (
    <>
      {escaped && (
        <span
          aria-hidden="true"
          className="inline-block h-[52px] shrink-0"
          style={{ width: size.w }}
        />
      )}
      <button
        ref={btnRef}
        type="button"
        className={btnClass}
        onClick={jump}
        style={
          escaped
            ? {
                position: 'fixed',
                left: pos.x,
                top: pos.y,
                zIndex: 80,
                width: size.w,
                margin: 0,
                transition: 'left 0.35s ease, top 0.35s ease',
              }
            : undefined
        }
      >
        No
      </button>
    </>
  );
}
