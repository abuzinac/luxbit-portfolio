type Props = {
  className?: string;
};

/**
 * Chip / node icon aligned with the luxbit brand mark (vector, uses currentColor — no raster box).
 */
export default function LuxbitChipMark({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g
        stroke="currentColor"
        strokeWidth={1.85}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="13" y="13" width="14" height="14" rx="1.5" />
        <line x1="13" y1="13" x2="5" y2="5" />
        <line x1="27" y1="13" x2="35" y2="5" />
        <line x1="13" y1="20" x2="3" y2="20" />
        <line x1="27" y1="20" x2="37" y2="20" />
        <line x1="13" y1="27" x2="5" y2="35" />
        <line x1="27" y1="27" x2="35" y2="35" />
      </g>
      <circle cx="5" cy="5" r="2.35" fill="currentColor" />
      <circle cx="35" cy="5" r="2.35" fill="currentColor" />
      <circle cx="3" cy="20" r="2.35" fill="currentColor" />
      <circle cx="37" cy="20" r="2.35" fill="currentColor" />
      <circle cx="5" cy="35" r="2.35" fill="currentColor" />
      <circle cx="35" cy="35" r="2.35" fill="currentColor" />
    </svg>
  );
}
