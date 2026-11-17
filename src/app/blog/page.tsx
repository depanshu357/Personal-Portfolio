import type { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import Artifact from "@/components/Artifact";
import Reveal from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on engineering, architecture, and the craft of code.",
};

const TILTS = [-0.6, 0.4, -0.3, 0.5, -0.2, 0.3];

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Reveal>
        <header className="mb-section-gap relative">
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 lg:col-span-8 lg:col-start-2">
              <SectionEyebrow className="mb-5">Words & Notes</SectionEyebrow>
              <h1 className="font-serif text-h1 text-primary mt-5 mb-6 break-words">
                Field Notes
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl">
                Writing on systems, the craft of code, and what I&apos;m
                learning as I go. New entries land here whenever a thought is
                worth committing to print.
              </p>
            </div>
          </div>
          <Artifact
            color="gold"
            className="-top-10 right-10 md:right-32 w-64 h-64 opacity-10"
          />
        </header>
      </Reveal>

      {posts.length === 0 ? (
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-12 text-center">
          <p className="text-body-lg text-on-surface-variant">
            No posts yet. Drop an{" "}
            <code className="bg-surface-container px-2 py-1 rounded-sm text-sm">
              .mdx
            </code>{" "}
            file in{" "}
            <code className="bg-surface-container px-2 py-1 rounded-sm text-sm">
              src/content/blog/
            </code>{" "}
            and refresh.
          </p>
        </div>
      ) : (
        <Reveal
          staggerChildren
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {posts.map((post, i) => (
            <div
              key={post.slug}
              style={{
                transform: `rotate(${TILTS[i % TILTS.length]}deg)`,
              }}
              className={i % 2 === 1 ? "lg:mt-12" : ""}
            >
              <BlogCard post={post} />
            </div>
          ))}
        </Reveal>
      )}
    </>
  );
}
