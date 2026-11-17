import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import Artifact from "@/components/Artifact";

export const metadata: Metadata = {
  title: "CV",
  description: "Download Depanshu Sahu's CV / résumé.",
};

const CV_PATH = "/files/Depanshu_Sahu_CV.pdf";

export default function CVPage() {
  return (
    <>
      <Reveal>
        <header className="mb-12 relative">
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 lg:col-span-8 lg:col-start-2">
              <SectionEyebrow className="mb-5">Résumé</SectionEyebrow>
              <h1 className="font-serif text-h1 text-primary mt-5 mb-6">
                Curriculum Vitae
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl mb-8">
                A one-page overview of my experience, skills, and education.
                Feel free to view it here or download a copy.
              </p>
              <a
                href={CV_PATH}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-bold text-label-caps tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-base">
                  download
                </span>
                Download CV
              </a>
            </div>
          </div>
          <Artifact
            color="secondary"
            className="-top-10 right-10 md:right-32 w-64 h-64 opacity-20"
          />
        </header>
      </Reveal>

      <Reveal>
        <section className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12">
            <div className="border border-outline-variant/30 rounded-lg overflow-hidden bg-surface-container shadow-lg">
              <div className="flex items-center justify-between gap-4 px-4 py-3 bg-surface-container-high border-b border-outline-variant/30">
                <span className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase">
                  Depanshu_Sahu_CV.pdf
                </span>
                <a
                  href={CV_PATH}
                  download
                  className="inline-flex items-center gap-1 text-label-caps font-bold tracking-[0.1em] text-primary uppercase hover:underline underline-offset-4"
                  title="Download PDF"
                >
                  <span className="material-symbols-outlined text-base">
                    download
                  </span>
                  Download
                </a>
              </div>
              <iframe
                src={CV_PATH}
                title="Depanshu Sahu CV"
                className="w-full border-0"
                style={{ height: "calc(100vh - 280px)", minHeight: "600px" }}
              />
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
