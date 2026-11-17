type Props = {
  src?: string;
  title: string;
  className?: string;
};

export default function BlogCover({ src, title, className = "" }: Props) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        className={`block h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-container ${className}`}
      role="img"
      aria-label={`Placeholder cover for ${title}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24px_24px,rgba(212,175,55,0.2)_0,rgba(212,175,55,0.2)_2px,transparent_2px),linear-gradient(135deg,rgba(74,55,40,0.08)_0,rgba(74,55,40,0.08)_1px,transparent_1px)] bg-[length:48px_48px,18px_18px]" />
      <div className="absolute inset-x-8 top-1/2 h-px bg-outline-variant/60" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-outline-variant/50 bg-surface/80 text-secondary shadow-sm backdrop-blur-sm">
        <span className="material-symbols-outlined text-3xl">article</span>
      </div>
    </div>
  );
}
