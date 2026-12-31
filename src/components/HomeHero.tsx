"use client";

import HeroPortrait from "./HeroPortrait";
import StatusPill from "./StatusPill";
import MagneticButton from "./MagneticButton";
import RightNow from "./RightNow";
import Reveal from "./Reveal";
import { SITE } from "@/lib/site";

type Props = {
  photoSrc: string;
};

export default function HomeHero({ photoSrc }: Props) {
  return (
    <section className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter items-center mb-section-gap">
      <Reveal
        staggerChildren
        className="md:col-span-7 order-2 md:order-1 relative z-10"
      >
        <StatusPill label={SITE.status} className="mb-8" />
        <h1 className="font-serif text-h1 text-primary leading-[1.05] mb-6">
          {SITE.name}
        </h1>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-chat"))}
          className="group inline-flex items-center gap-2 font-serif italic text-body-md text-on-surface-variant border-b border-dashed border-outline-variant/70 hover:text-primary hover:border-primary transition-colors duration-300 mb-8 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base group-hover:animate-pulse">
            auto_awesome
          </span>
          Chat with my AI doppelgänger to know me better
        </button>
        <p className="font-serif italic text-h3 text-on-surface-variant mb-8">
          {SITE.role}
        </p>
        <div className="space-y-5 mb-10 max-w-xl">
          {SITE.bio.map((paragraph, i) => (
            <p key={i} className="text-body-lg text-on-surface-variant">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <MagneticButton
            href="/projects"
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-md text-label-caps font-bold tracking-[0.1em] uppercase hover:bg-primary-container transition-colors duration-300"
          >
            View Work
            <span className="material-symbols-outlined text-base">
              arrow_outward
            </span>
          </MagneticButton>
          <MagneticButton
            href="/blog"
            className="inline-flex items-center gap-2 border-[1.5px] border-primary text-primary px-6 py-3 rounded-md text-label-caps font-bold tracking-[0.1em] uppercase hover:bg-primary hover:text-on-primary transition-colors duration-300"
            strength={5}
          >
            Read Blog
          </MagneticButton>
        </div>
        <RightNow />
      </Reveal>

      <div className="md:col-span-5 order-1 md:order-2 relative">
        <HeroPortrait src={photoSrc} alt={`${SITE.name} portrait`} />
      </div>
    </section>
  );
}
