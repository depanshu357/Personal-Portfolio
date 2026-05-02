import type { Metadata } from "next";
import Artifact from "@/components/Artifact";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch.",
};

export default function ContactPage() {
  // TODO: wire form submission to a real backend (Formspree, Resend, etc.).
  // The mailto: action below is a no-backend placeholder that opens the
  // user's email client with the form contents.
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
            <form
            method="post"
            action={`mailto:${SITE.email}`}
            encType="text/plain"
            className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-8 md:p-10 space-y-8"
          >
            <FormField
              name="name"
              label="Name"
              type="text"
              placeholder="Your name"
              required
            />
            <FormField
              name="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <FormTextArea
              name="message"
              label="Message"
              placeholder="What's on your mind?"
              required
            />
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-md text-label-caps font-bold tracking-[0.1em] uppercase hover:bg-primary-container transition-colors duration-300"
              >
                Send Message
                <span className="material-symbols-outlined text-base">
                  send
                </span>
              </button>
            </div>
            </form>
          </div>
        </section>
      </Reveal>
    </>
  );
}

type FieldProps = {
  name: string;
  label: string;
  type: "text" | "email";
  placeholder: string;
  required?: boolean;
};

function FormField({ name, label, type, placeholder, required }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase mb-3"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:outline-none focus:ring-0 py-2 text-body-md text-primary placeholder:text-on-surface-variant/40 transition-colors"
      />
    </div>
  );
}

type AreaProps = {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
};

function FormTextArea({ name, label, placeholder, required }: AreaProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase mb-3"
      >
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={6}
        placeholder={placeholder}
        required={required}
        className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:outline-none focus:ring-0 py-2 text-body-md text-primary placeholder:text-on-surface-variant/40 transition-colors resize-none"
      />
    </div>
  );
}
