import Scribble from "./Scribble";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="w-full mt-20 border-t border-ink/10 bg-cream">
      <div className="max-w-container-max mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 items-start">
        {/* Sign-off — slightly personal, not corporate */}
        <div>
          <div className="font-serif font-bold italic text-ink text-2xl mb-3">
            {SITE.brand}
          </div>
          <p className="font-serif italic text-ink/70 text-sm leading-relaxed max-w-xs">
            Built by hand, line by line, from {SITE.location}.
          </p>
          <div className="mt-3 w-24 text-gold/70">
            <Scribble className="w-full h-3" />
          </div>
        </div>

        {/* Center column — copyright */}
        <div className="md:text-center">
          <p className="font-serif text-sm tracking-wide text-ink/70">
            © {new Date().getFullYear()}
          </p>
          <p className="font-serif text-sm italic text-ink/50 mt-1">
            No tracking. No newsletter pop-ups. Just words and code.
          </p>
        </div>

        {/* Links */}
        <div className="md:text-right">
          <div className="flex md:justify-end gap-6 mb-3">
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="font-serif text-sm tracking-wide text-ink/60 hover:text-ink transition-colors"
            >
              GitHub
            </a>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-serif text-sm tracking-wide text-ink/60 hover:text-ink transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={SITE.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="font-serif text-sm tracking-wide text-ink/60 hover:text-ink transition-colors"
            >
              X/Twitter
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="font-serif text-sm tracking-wide text-ink/60 hover:text-ink transition-colors"
            >
              Email
            </a>
          </div>
          <p className="font-serif text-xs italic text-ink/40">
            ↳ if you read this far, say hi.
          </p>
        </div>
      </div>
    </footer>
  );
}
