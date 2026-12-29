/**
 * The SK brand logo mark for Sohail Koutari.
 * Uses `currentColor` fill so it adapts to its parent text color.
 */
export function Logo({
  className,
  title,
}: {
  className?: string;
  weight?: number;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <text
        x="500"
        y="690"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="560"
        fontWeight="800"
        letterSpacing="-30"
      >
        SK
      </text>
      <circle cx="845" cy="700" r="42" />
    </svg>
  );
}
