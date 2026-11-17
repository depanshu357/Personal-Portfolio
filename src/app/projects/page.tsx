import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import Artifact from "@/components/Artifact";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects, experiments, and things I've shipped.",
};

const TILTS = [-0.5, 0.4, -0.3, 0.6];

export default function ProjectsPage() {
  return (
    <>
      <Reveal>
        <header className="mb-section-gap relative">
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 lg:col-span-8 lg:col-start-2">
              <SectionEyebrow className="mb-5">Selected Work</SectionEyebrow>
              <h1 className="font-serif text-h1 text-primary mt-5 mb-6">
                Workshop
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl">
                A curated set of things I&apos;ve built — production systems,
                tools I needed and couldn&apos;t find, and the occasional
                experiment that went somewhere unexpected.
              </p>
            </div>
          </div>
          <Artifact
            color="secondary"
            className="-top-10 right-10 md:right-32 w-64 h-64 opacity-20"
          />
        </header>
      </Reveal>

      <Reveal staggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project, i) => (
          <div
            key={project.title}
            style={{ transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
            className={i % 2 === 1 ? "md:mt-12" : ""}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </Reveal>
    </>
  );
}
