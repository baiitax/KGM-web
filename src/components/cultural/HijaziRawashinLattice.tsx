import { useId } from "react";

/** Turned-wood screen of a Hijazi rawshan: octagon cells, spindles and small bosses. Decorative. */
export function HijaziRawashinLattice({ opacity = 0.05, className = "" }: { opacity?: number; className?: string }) {
  const id = `rawashin${useId().replace(/\W/g, "")}`;
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 size-full select-none ${className}`} style={{ opacity }}>
      <defs>
        <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.75">
            <path d="M25 10H47L62 25V47L47 62H25L10 47V25Z" />
            <path d="M36 16 41.9 21.9H50.1V30.1L56 36 50.1 41.9V50.1H41.9L36 56 30.1 50.1H21.9V41.9L16 36 21.9 30.1V21.9H30.1Z" />
            <circle cx="36" cy="36" r="7" />
            <path d="M36 0V10M36 62V72M0 36H10M62 36H72M10 25 0 15M62 25 72 15M10 47 0 57M62 47 72 57M25 10 15 0M47 10 57 0M25 62 15 72M47 62 57 72" />
            <circle cx="0" cy="0" r="6" /><circle cx="72" cy="0" r="6" /><circle cx="0" cy="72" r="6" /><circle cx="72" cy="72" r="6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
