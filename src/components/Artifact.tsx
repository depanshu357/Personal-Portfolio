type Props = {
  className?: string;
  color?: "gold" | "primary" | "secondary";
};

const colorMap = {
  gold: "bg-gold",
  primary: "bg-primary-container",
  secondary: "bg-secondary-container",
};

export default function Artifact({ className = "", color = "gold" }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute mix-blend-multiply rounded-full blur-3xl ${colorMap[color]} ${className}`}
    />
  );
}
