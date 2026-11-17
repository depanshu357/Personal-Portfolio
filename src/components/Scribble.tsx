type Props = {
  className?: string;
  /** Stroke color. Defaults to the warm gold accent. */
  color?: string;
};

/**
 * A hand-drawn squiggle used under section eyebrows.
 * Path is intentionally imperfect — small wobbles, uneven amplitude.
 */
export default function Scribble({ className, color = "#D4AF37" }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 140 12"
      className={className}
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M2 7 C 12 2, 22 11, 34 6 S 56 2, 68 7 S 92 11, 104 5 S 130 9, 138 4"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
