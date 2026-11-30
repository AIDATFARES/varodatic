'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Amber tile with an ink "V" and a teal on-air dot (same drawing as public/brand/varodatic-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="vd-logo__mark">
      <defs>
        <linearGradient id="vd-mark-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd36b" />
          <stop offset="0.45" stopColor="#f5a524" />
          <stop offset="1" stopColor="#ff6a2b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#vd-mark-g)" />
      <path d="M15 17 L29.5 47 L36 33.5" fill="none" stroke="#17110a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40.5 24 L49 17" fill="none" stroke="#17110a" strokeWidth="8" strokeLinecap="round" />
      <circle cx="50" cy="47" r="5.5" fill="#17110a" />
      <circle cx="50" cy="47" r="2.8" fill="#37d3c1" />
    </svg>
  );
}

/** Varodatic logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="vd-logo" aria-label="Varodatic — home" onClick={onClick}>
      <LogoMark />
      <span className="vd-logo__text notranslate" translate="no">
        <span className="vd-logo__name">Varo</span>
        <span className="vd-logo__sub">datic</span>
      </span>
    </Link>
  );
}
