import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import Script from "next/script";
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
        {/* Default Statcounter code for Deps' Work https://depanshu.xyz */}
        <Script id="statcounter-config" strategy="afterInteractive">
          {`
            var sc_project=13227375;
            var sc_invisible=1;
            var sc_security="62ab4b49";
          `}
        </Script>
        <Script
          src="https://www.statcounter.com/counter/counter.js"
          strategy="afterInteractive"
        />
        <noscript>
          <div className="statcounter">
            <a
              title="site stats"
              href="https://statcounter.com/"
              target="_blank"
              rel="noreferrer"
            >
              <img
                className="statcounter"
                src="https://c.statcounter.com/13227375/0/62ab4b49/1/"
                alt="site stats"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>
        </noscript>
        <a href="https://statcounter.com/p13227375/?guest=1">
          View My Stats
        </a>
        {/* End of Statcounter Code */}
      </body>
    </html>
  );
}
