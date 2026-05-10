import Link from "next/link";
import BlogCover from "@/components/BlogCover";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/blog";

type Props = {
  post: PostMeta;
  compact?: boolean;
};

export default function BlogCard({ post, compact = false }: Props) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden bg-surface-container-low border border-outline-variant/30 rounded-lg hover:-translate-y-1 transition-transform duration-300 shadow-[inset_0_2px_10px_rgba(74,55,40,0.02)]"
    >
      <div className={compact ? "aspect-[4/3]" : "aspect-[5/4]"}>
        <BlogCover src={post.cover} title={post.title} />
      </div>
      <div className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase">
            {formatDate(post.date)}
          </span>
          <span className="text-on-surface-variant/40">•</span>
          <span className="text-label-caps font-bold tracking-[0.1em] text-on-surface-variant/60 uppercase">
            {post.readingTime}
          </span>
        </div>
        <h3
          className={`font-serif text-primary mb-3 leading-tight group-hover:underline decoration-gold underline-offset-4 ${
            compact ? "text-h3" : "text-h2"
          }`}
        >
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-body-md text-on-surface-variant mb-5 line-clamp-3">
            {post.excerpt}
          </p>
        )}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded bg-gold/15 text-primary text-label-caps font-bold tracking-[0.1em] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
