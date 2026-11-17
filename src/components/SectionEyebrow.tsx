import Scribble from "./Scribble";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function SectionEyebrow({ children, className = "" }: Props) {
  return (
    <span className={`inline-block relative ${className}`}>
      <span className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase">
        {children}
      </span>
      <Scribble className="absolute -bottom-2 left-0 w-[110%] h-[10px]" />
    </span>
  );
}
