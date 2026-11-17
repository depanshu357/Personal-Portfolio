type Props = {
  label: string;
  className?: string;
};

export default function StatusPill({ label, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 bg-surface-container py-2 px-4 rounded-full border border-outline-variant/30 ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
      </span>
      <span className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase">
        {label}
      </span>
    </span>
  );
}
