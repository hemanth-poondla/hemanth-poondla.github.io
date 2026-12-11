import type { ReactNode } from "react";

/** Hand-drawn line icons: ink outline, accent details. Colours follow the active theme. */
function Base({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="life-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const A = { stroke: "var(--accent)", fill: "var(--accent)" };
const soft = { fill: "var(--accent)", fillOpacity: 0.16, stroke: "currentColor" };

export const ChessIcon = () => (
  <Base label="Chess knight">
    <path d="M18 56h30M20 56l2-8h22l2 8" />
    <path {...soft} d="M22 48c0-10 4-14 9-19-6 1-11-2-13-7l8-14 4 4c11-3 20 5 20 17 0 7-2 13-4 19Z" />
    <circle cx="34" cy="19" r="1.8" {...A} />
    <path d="M40 22c3 3 4 7 3 12M36 26c2 2 3 5 2 9" strokeWidth="1.6" stroke="var(--accent)" />
  </Base>
);

export const CricketIcon = () => (
  <Base label="Cricket bat and ball">
    <g transform="rotate(40 28 32)">
      <rect {...soft} x="20" y="4" width="16" height="36" rx="4" />
      <path d="M28 40v14" />
      <rect x="25" y="46" width="6" height="12" rx="3" />
      <path d="M24 12h8" stroke="var(--accent)" strokeWidth="1.6" />
    </g>
    <circle cx="49" cy="46" r="8" fill="var(--accent)" stroke="currentColor" />
    <path d="M43.5 41.5c3 2 7 2 11 0M43.5 50.5c3-2 7-2 11 0" strokeWidth="1.4" stroke="currentColor" />
  </Base>
);

export const MusicIcon = () => (
  <Base label="Headphones">
    <path d="M12 40V32a20 20 0 0 1 40 0v8" />
    <rect {...soft} x="9" y="38" width="11" height="17" rx="5" />
    <rect {...soft} x="44" y="38" width="11" height="17" rx="5" />
    <path d="M27 36v10M32 31v20M37 37v8" stroke="var(--accent)" />
  </Base>
);

export const TravelIcon = () => (
  <Base label="Paper plane on a route">
    <path d="M6 54c8-2 12-12 20-14" strokeDasharray="1 5" stroke="var(--accent)" />
    <path {...soft} d="M56 8 8 26l17 7 7 19Z" />
    <path d="M25 33 56 8" />
    <circle cx="8" cy="54" r="3" {...A} />
  </Base>
);

export const BookIcon = () => (
  <Base label="Open book">
    <path {...soft} d="M32 20c-6-4-16-4-24-1v31c8-3 18-3 24 1 6-4 16-4 24-1V19c-8-3-18-3-24 1Z" />
    <path d="M32 20v31" />
    <path d="M32 3v8M28 7h8" stroke="var(--accent)" />
  </Base>
);

export const TrophyIcon = () => (
  <Base label="Trophy">
    <path {...soft} d="M20 8h24v18a12 12 0 0 1-24 0Z" />
    <path d="M20 12h-8c0 9 3 14 8 14M44 12h8c0 9-3 14-8 14M32 38v10M24 56h16M27 48h10v8" />
    <path d="m30 17 3-2v14" stroke="var(--accent)" />
  </Base>
);

export const CrownIcon = () => (
  <Base label="Crown">
    <path {...soft} d="M10 46 6 20l16 12 10-18 10 18 16-12-4 26Z" />
    <path d="M12 54h40" />
    <circle cx="6" cy="20" r="2.4" {...A} /><circle cx="32" cy="14" r="2.4" {...A} /><circle cx="58" cy="20" r="2.4" {...A} />
  </Base>
);

export const StarIcon = () => (
  <Base label="Star">
    <path {...soft} d="m32 7 7.5 17.5L58 26 44 38.5 48.5 57 32 47 15.5 57 20 38.5 6 26l18.5-1.5Z" />
    <circle cx="32" cy="32" r="3" {...A} />
  </Base>
);
