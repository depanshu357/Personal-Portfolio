import type { Metadata } from "next";
import Artifact from "@/components/Artifact";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch.",
};

export default function ContactPage() {
  return (
    <>
      <Reveal>
        <header className="mb-section-gap relative">
          <Artifact
            color="gold"
            className="-top-10 right-10 md:right-32 w-64 h-64 opacity-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-7 md:col-start-1">
              <SectionEyebrow className="mb-5">Say Hello</SectionEyebrow>
              <h1 className="font-serif text-h1 text-primary mt-5 mb-6">
                Let&apos;s talk
              </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xl mb-8">
              Have a project, a question, or just want to say hello? Drop a
              line below and it&apos;ll land in my inbox.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">
                  alternate_email
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-body-md text-primary hover:underline decoration-gold underline-offset-4"
                >
                  {SITE.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary">
                  link
                </span>
                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-body-md text-primary hover:underline decoration-gold underline-offset-4"
                >
                  GitHub
                </a>
                <span className="text-on-surface-variant/40">•</span>
                <a
                  href={SITE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-body-md text-primary hover:underline decoration-gold underline-offset-4"
                >
                  LinkedIn
                </a>
                <span className="text-on-surface-variant/40">•</span>
                <a
                  href={SITE.socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="text-body-md text-primary hover:underline decoration-gold underline-offset-4"
                >
                  X/Twitter
                </a>
              </div>
            </div>
            </div>
          </div>
        </header>
      </Reveal>

      <Reveal>
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 md:col-start-3">
            <ContactForm />
          </div>
        </section>
      </Reveal>
    </>
  );
}
