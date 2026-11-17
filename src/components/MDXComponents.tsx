import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export const mdxComponents: MDXComponents = {
  h1: ({ children, ...props }) => (
    <h1
      className="font-serif text-h1 text-primary mt-16 mb-6 first:mt-0 break-words"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="font-serif text-h2 text-primary mt-14 mb-5 break-words"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="font-serif text-h3 text-primary mt-10 mb-4 break-words"
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ children, ...props }) => (
    <p className="text-body-lg text-on-surface-variant mb-6 break-words" {...props}>
      {children}
    </p>
  ),
  a: ({ children, href, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="text-primary underline decoration-gold underline-offset-4 hover:decoration-2 transition-all"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href ?? "#"}
        className="text-primary underline decoration-gold underline-offset-4 hover:decoration-2 transition-all"
      >
        {children}
      </Link>
    );
  },
  ul: ({ children, ...props }) => (
    <ul
      className="list-disc list-outside pl-6 mb-6 space-y-2 text-body-lg text-on-surface-variant marker:text-secondary"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="list-decimal list-outside pl-6 mb-6 space-y-2 text-body-lg text-on-surface-variant marker:text-secondary"
      {...props}
    >
      {children}
    </ol>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="border-l-2 border-gold pl-6 my-8 italic font-serif text-body-lg text-primary break-words"
      {...props}
    >
      {children}
    </blockquote>
  ),
  code: ({ children, ...props }) => (
    <code
      className="bg-surface-container px-1.5 py-0.5 rounded-sm text-[0.95em] font-mono text-primary break-all"
      {...props}
    >
      {children}
    </code>
  ),
  pre: ({ children, ...props }) => (
    <pre
      className="bg-inverse-surface text-inverse-on-surface p-6 rounded-md overflow-x-auto mb-6 text-sm font-mono"
      {...props}
    >
      {children}
    </pre>
  ),
  hr: (props) => (
    <hr className="my-12 border-outline-variant/40" {...props} />
  ),
  img: ({ src, alt, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt ?? ""}
      className="rounded-md my-8 w-full"
      {...props}
    />
  ),
};
