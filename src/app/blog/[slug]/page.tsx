import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { getAllSlugs, getPostBySlug, formatDate } from "@/lib/blog";
import BlogCover from "@/components/BlogCover";
import { mdxComponents } from "@/components/MDXComponents";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> }
): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto break-words">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-label-caps font-bold tracking-[0.1em] text-on-surface-variant hover:text-primary uppercase mb-12 transition-colors"
      >
        <span className="material-symbols-outlined text-base">
          arrow_back
        </span>
        All posts
      </Link>

      <header className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase">
            {formatDate(post.meta.date)}
          </span>
          <span className="text-on-surface-variant/40">•</span>
          <span className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant/60 uppercase">
            {post.meta.readingTime}
          </span>
        </div>
        <h1 className="font-serif text-h1 text-primary leading-tight mb-6">
          {post.meta.title}
        </h1>
        {post.meta.excerpt && (
          <p className="text-body-lg text-on-surface-variant max-w-2xl">
            {post.meta.excerpt}
          </p>
        )}
        {post.meta.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6">
            {post.meta.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded bg-gold/15 text-primary text-label-caps font-bold tracking-[0.1em] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="mt-10 aspect-[16/9] overflow-hidden rounded-lg border border-outline-variant/30 bg-surface-container-low">
          <BlogCover src={post.meta.cover} title={post.meta.title} />
        </div>
      </header>

      <hr className="my-12 border-outline-variant/40" />

      <div className="font-sans">
        <MDXRemote
          source={post.source}
          components={mdxComponents}
          options={{
            // Repository-owned posts use JSX expressions for their SVG diagrams.
            blockJS: false,
            blockDangerousJS: true,
            mdxOptions: {
              rehypePlugins: [
                rehypeSlug,
                [rehypeAutolinkHeadings, { behavior: "wrap" }],
              ],
            },
          }}
        />
      </div>
    </article>
  );
}
