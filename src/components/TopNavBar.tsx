"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function TopNavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-ink/10 bg-cream/80 backdrop-blur-md transition-all duration-300">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-serif font-semibold italic tracking-tight text-ink"
          onClick={() => setOpen(false)}
        >
          {SITE.brand}
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  active
                    ? "text-ink font-bold border-b-2 border-ink pb-1 text-label-caps tracking-[0.1em] uppercase"
                    : "text-ink/60 hover:text-ink hover:underline decoration-tan-warm underline-offset-4 transition-all duration-300 text-label-caps font-bold tracking-[0.1em] uppercase"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2 bg-surface-container py-2 px-4 rounded-full border border-outline-variant/30">
          <span className="w-2 h-2 rounded-full bg-secondary" />
          <span className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase">
            {SITE.status}
          </span>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden text-primary"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="material-symbols-outlined text-3xl">
            {open ? "close" : "menu"}
          </span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink/10 bg-cream/95 backdrop-blur-md">
          <div className="flex flex-col px-6 py-4 gap-4">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={
                    active
                      ? "text-ink font-bold text-label-caps tracking-[0.1em] uppercase"
                      : "text-ink/70 hover:text-ink text-label-caps font-bold tracking-[0.1em] uppercase"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant uppercase">
                {SITE.status}
              </span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
