import type { Metadata } from "next";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Artifact from "@/components/Artifact";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { ROLES, SKILLS } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Career trajectory and technical work history.",
};

export default function ExperiencePage() {
  return (
    <>
      <Reveal>
        <header className="mb-section-gap relative">
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 lg:col-span-8 lg:col-start-2">
              <SectionEyebrow className="mb-5">A Decade & Change</SectionEyebrow>
              <h1 className="font-serif text-h1 text-primary mt-5 mb-6">
                Career Trajectory
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl">
                A chronological exploration of professional roles, highlighting
                architectural decisions, technical leadership, and foundational
                systems built over the past decade.
              </p>
            </div>
          </div>
          <Artifact
            color="gold"
            className="-top-10 right-10 md:right-32 w-64 h-64 opacity-10"
          />
        </header>
      </Reveal>

      <ExperienceTimeline roles={ROLES} />

      <Reveal>
        <section className="mt-section-gap">
          <div className="grid grid-cols-12 gap-gutter items-start">
            <div className="col-span-12 md:col-span-4 lg:col-span-3">
              <h3 className="font-serif text-h3 text-primary md:sticky md:top-32">
                Technical Arsenal
              </h3>
            </div>
            <div className="col-span-12 md:col-span-8 lg:col-span-9 mt-8 md:mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SKILLS.map((bucket) => (
                <div
                  key={bucket.title}
                  className="bg-surface-container-highest/40 backdrop-blur-sm p-8 rounded-lg border border-outline-variant/30 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="flex items-center mb-6 border-b border-primary/10 pb-4">
                    <span className="material-symbols-outlined text-primary mr-3 text-2xl">
                      {bucket.icon}
                    </span>
                    <h4 className="font-serif text-[1.5rem] font-medium text-primary">
                      {bucket.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {bucket.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-body-md text-on-surface-variant bg-surface px-4 py-2 rounded shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
