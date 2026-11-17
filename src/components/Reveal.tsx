"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  staggerChildren?: boolean;
  childSelector?: string;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  staggerChildren = false,
  childSelector,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = staggerChildren
      ? Array.from(el.querySelectorAll<HTMLElement>(childSelector ?? ":scope > *"))
      : [el];

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    // Synchronously hide before paint to avoid flash.
    gsap.set(targets, { opacity: 0, y });

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: staggerChildren ? 0.08 : 0,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, y, staggerChildren, childSelector]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
