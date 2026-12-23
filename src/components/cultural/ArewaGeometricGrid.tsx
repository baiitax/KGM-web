import { useId } from "react";

/** Hausa dagi knot reduced to hairlines: two interlaced loops on a stepped field. Decorative. */
export function ArewaGeometricGrid({ opacity = 0.04, className = "" }: { opacity?: number; className?: string }) {
  const id = `arewa${useId().replace(/\W/g, "")}`;
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 size-full select-none ${className}`} style={{ opacity }}>
      <defs>
        <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.75">
            <path d="M60 18 74 32H88V46L102 60 88 74V88H74L60 102 46 88H32V74L18 60 32 46V32H46Z" />
            <path d="M60 30 90 60 60 90 30 60Z" />
            <path d="M46 46H74V74H46Z" />
            <path d="M60 46 74 60 60 74 46 60Z" />
            <path d="M60 0V18M60 102V120M0 60H18M102 60H120" />
            <path d="M0 14H14V0M106 0V14H120M0 106H14V120M106 120V106H120" />
            <path d="M0 28H28V0M92 0V28H120M0 92H28V120M92 120V92H120" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
