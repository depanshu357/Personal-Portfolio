import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import BlogCard from "@/components/BlogCard";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { getAllPosts } from "@/lib/blog";

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <HomeHero photoSrc="/profile2.webp" />

      {latestPosts.length > 0 && (
        <section className="mb-section-gap">
          <Reveal>
            <div className="grid grid-cols-12 gap-gutter items-end mb-12">
              <div className="col-span-12 md:col-span-8">
                <SectionEyebrow>Field Notes</SectionEyebrow>
                <h2 className="font-serif text-h2 text-primary mt-5">
                  Recent writing
                </h2>
              </div>
              <div className="col-span-12 md:col-span-4 md:text-right">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-label-caps font-bold tracking-[0.1em] text-primary uppercase hover:underline decoration-gold underline-offset-4"
                >
                  All posts
                  <span className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal
            staggerChildren
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {latestPosts.map((post, i) => (
              <div
                key={post.slug}
                style={{
                  transform: `rotate(${[-0.6, 0.4, -0.2][i % 3]}deg)`,
                }}
              >
                <BlogCard post={post} compact />
              </div>
            ))}
          </Reveal>
        </section>
      )}
    </>
  );
}
