"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Props = {
  src: string;
  alt: string;
};

export default function HeroPortrait({ src, alt }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLDivElement>(null);
  const sketch = useRef<SVGSVGElement>(null);
  const figure = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!wrap.current) return;

    if (prefersReducedMotion()) {
      gsap.set([blob.current, sketch.current, figure.current], {
        opacity: 1,
        scale: 1,
        y: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Entrance — backdrop swells in first, then the figure settles.
      gsap.set(blob.current, { opacity: 0, scale: 0.85 });
      gsap.set(sketch.current, { opacity: 0 });
      gsap.set(figure.current, { opacity: 0, y: 20 });

      const tl = gsap.timeline({ delay: 0.15 });
      tl.to(blob.current, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power2.out",
      })
        .to(
          sketch.current,
          { opacity: 1, duration: 1.4, ease: "power1.out" },
          "<0.1"
        )
        .to(
          figure.current,
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
          "<0.2"
        );

      // Slow float — never identical, easing makes it feel hand-drifted.
      gsap.to(figure.current, {
        y: "+=10",
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });

      // Backdrop drifts at a different rhythm, so they never sync up.
      gsap.to(blob.current, {
        rotation: 8,
        duration: 22,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, wrap.current);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrap}
      className="relative w-full max-w-md mx-auto md:ml-auto aspect-square"
    >
      {/* Soft backdrop blob — fills the visual weight the photo's missing background used to provide */}
      <div
        ref={blob}
        aria-hidden
        className="absolute inset-4 bg-gold/30 blur-3xl pointer-events-none"
        style={{ borderRadius: "62% 38% 55% 45% / 48% 60% 40% 52%" }}
      />

      {/* Hand-drawn sketched circle — adds a personal mark behind the figure */}
      <svg
        ref={sketch}
        aria-hidden
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <filter id="rough">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02"
              numOctaves="2"
              seed="3"
            />
            <feDisplacementMap in="SourceGraphic" scale="3" />
          </filter>
        </defs>
        <ellipse
          cx="200"
          cy="210"
          rx="158"
          ry="160"
          fill="none"
          stroke="#4A3728"
          strokeOpacity="0.18"
          strokeWidth="1.5"
          strokeDasharray="2 6"
          filter="url(#rough)"
        />
      </svg>

      {/* Figure — transparent PNG/WebP cutout, no frame */}
      <div ref={figure} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 80vw, 400px"
          className="object-contain drop-shadow-[0_18px_30px_rgba(74,55,40,0.25)]"
        />
      </div>
    </div>
  );
}
