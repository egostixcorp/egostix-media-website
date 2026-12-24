"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import NextImage from "next/image";

const ALL = "all";

function normalizeLabel(value) {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .split("-")
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "ai") return "AI";
      if (lower === "smb" || lower === "smbs") return "SMBs";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export default function BlogList({ posts = [] }) {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const availableFilters = useMemo(() => {
    const counts = new Map();

    posts.forEach((post) => {
      if (post.category) {
        const cat =
          typeof post.category === "string"
            ? post.category.trim()
            : post.category;
        counts.set(cat, (counts.get(cat) || 0) + 1);
      }
      if (Array.isArray(post.tags)) {
        post.tags.forEach((tag) => {
          const t = typeof tag === "string" ? tag.trim() : tag;
          counts.set(t, (counts.get(t) || 0) + 1);
        });
      }
    });

    return Array.from(counts.entries())
      .sort((a, b) => {
        if (b[1] !== a[1]) return b[1] - a[1];
        return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
      })
      .slice(0, 6)
      .map(([value, count]) => ({ value, count }));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (activeFilter === ALL) return posts;

    return posts.filter((post) => {
      const cat =
        typeof post.category === "string"
          ? post.category.trim()
          : post.category;
      const tags = Array.isArray(post.tags)
        ? post.tags.map((t) => (typeof t === "string" ? t.trim() : t))
        : [];
      return cat === activeFilter || tags.includes(activeFilter);
    });
  }, [activeFilter, posts]);

  const filters = [{ value: ALL, count: posts.length }, ...availableFilters];

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-y border-[var(--color-rule)] py-5 tablet:flex-row tablet:items-center tablet:justify-between">
        <span className="text-sm font-medium text-[var(--color-ink-2)]">
          Filter by topic
        </span>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={
                  isActive
                    ? "rounded-[var(--radius-input)] border border-[var(--color-accent-edge)] bg-[var(--color-accent)] px-3.5 py-2 text-xs font-medium text-[var(--color-accent-ink)] transition-colors duration-150"
                    : "rounded-[var(--radius-input)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3.5 py-2 text-xs font-medium text-[var(--color-ink-2)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]"
                }
              >
                {filter.value === ALL ? "All" : normalizeLabel(filter.value)}
                <span className="ml-1.5 font-mono tabular opacity-75">
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid gap-6 tablet:grid-cols-2">
        {filteredPosts.map(
          ({
            slug,
            title,
            description,
            date,
            tags,
            category,
            coverImage,
            coverAlt,
          }) => (
            <li key={slug}>
              <Link
                href={`/blog/${slug}`}
                className="cut flex h-full flex-col overflow-hidden transition-colors duration-150 hover:border-[var(--color-accent)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]">
                  <NextImage
                    src={coverImage || "/egostix-media-trans.png"}
                    alt={coverAlt || title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
                      <time className="font-mono tabular">{date}</time>
                      {category && (
                        <span className="font-medium text-[var(--color-accent)]">
                          {normalizeLabel(category)}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                      {title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--color-ink-2)]">
                      {description}
                    </p>
                  </div>

                  {Array.isArray(tags) && tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 border-t border-[var(--color-rule)] pt-4">
                      {tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-2.5 py-1 text-xs text-[var(--color-ink-2)]"
                        >
                          {normalizeLabel(tag)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </li>
          )
        )}
      </ul>
    </section>
  );
}
