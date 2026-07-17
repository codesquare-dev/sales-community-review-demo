"use client";

import { useState } from "react";

function Star({ fill }: { fill: number }) {
  // fill: 0(빈 별) ~ 1(꽉 찬 별). 소수는 부분 채움.
  const pct = Math.max(0, Math.min(1, fill)) * 100;
  return (
    <span className="relative inline-block h-[1em] w-[1em] align-[-0.12em]">
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full text-slate-200" fill="currentColor">
        <path d="M12 17.3l-6.16 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.48 4.73 1.64 7.03z" />
      </svg>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <svg viewBox="0 0 24 24" className="h-full w-[1em] text-accent" fill="currentColor">
          <path d="M12 17.3l-6.16 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.48 4.73 1.64 7.03z" />
        </svg>
      </span>
    </span>
  );
}

export function StarDisplay({
  value,
  size = "text-base",
}: {
  value: number;
  size?: string;
}) {
  return (
    <span className={`inline-flex gap-0.5 ${size}`} aria-label={`별점 ${value.toFixed(1)}점`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={value - i} />
      ))}
    </span>
  );
}

export function StarInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <span className="inline-flex gap-1 text-2xl">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
          aria-label={`${i}점`}
          className="transition-transform hover:scale-110"
        >
          <Star fill={shown >= i ? 1 : 0} />
        </button>
      ))}
    </span>
  );
}
