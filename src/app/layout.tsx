import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";
import PaperTexture from "@/components/PaperTexture";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { SITE } from "@/lib/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.role}`,
  description: SITE.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${manrope.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-background text-on-background min-h-screen relative overflow-x-hidden">
        <PaperTexture />
        <TopNavBar />
        <main className="pt-32 pb-24 px-6 md:px-margin-page max-w-container-max mx-auto">
          {children}
        </main>
        <Footer />
        <Chatbot />
        {/* Page-view tracking for self-hosted analytics */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  fetch('/api/analytics/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      page: location.pathname,
                      referrer: document.referrer || null,
                    }),
                  });
                } catch (_) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
