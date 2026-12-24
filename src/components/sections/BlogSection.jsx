import React from "react";
import Link from "next/link";
import Image from "next/image";

const BlogSection = ({ posts = [] }) => {
  // Show only the latest 2 posts
  const recentPosts = posts.slice(0, 2);

  return (
    <section
      className="w-full border-t border-[var(--color-rule)] px-6 py-24 bg-[var(--color-paper)]"
      aria-labelledby="blog-heading"
    >
      <div className="cobalt-container max-w-5xl">
        <div className="flex flex-col gap-4 tablet:flex-row tablet:items-end tablet:justify-between">
          <div className="space-y-4">
            <h2
              id="blog-heading"
              className="font-display text-2xl tracking-[var(--tracking-display)] tablet:text-3xl laptop:text-4xl text-[var(--color-ink)]"
            >
              Systems-minded thoughts and insights.
            </h2>
            <p className="text-sm max-w-2xl leading-relaxed text-[var(--color-ink-2)]">
              Practical guides and essays on AI workflows, digital infrastructure, and rapid prototype execution.
            </p>
          </div>
          <div className="mt-4 tablet:mt-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
            >
              <span>All articles</span>
              <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {recentPosts.map((post, i) => (
            <article key={i}>
              <Link
                href={`/blog/${post.slug}`}
                className="group cut flex h-full flex-col overflow-hidden transition-colors hover:border-[var(--color-accent)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[var(--color-paper-2)]">
                  <Image
                    src={post.coverImage || "/egostix-media-trans.png"}
                    alt={post.coverAlt || post.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="border-b border-[var(--color-rule)] pb-3">
                    <p className="font-mono text-xs text-[var(--color-muted)] tabular">{post.date}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                      {post.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                      {post.description}
                    </p>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
