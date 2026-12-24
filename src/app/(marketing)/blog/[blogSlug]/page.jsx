import React from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import { promises as fs } from "fs";
import path from "path";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

import { Quote } from "@/components/Md/Quote";
import { Image } from "@/components/Md/Image";
import { Callout } from "@/components/Md/Callout";
import { Highlight } from "@/components/Md/Highlight";
import JsonLd from "@/components/global/JsonLd";

const components = {
  Quote,
  Image,
  Callout,
  Highlight,
};

export async function generateMetadata({ params }) {
  const filePath = path.join(
    process.cwd(),
    "contents",
    `${params.blogSlug}.mdx`,
  );
  const fileContent = await fs.readFile(filePath, "utf-8");

  const { frontmatter } = await compileMDX({
    source: fileContent,
    options: { parseFrontmatter: true },
  });

  const canonicalUrl = `https://media.egostix.com/blog/${params.blogSlug}`;

  return {
    title: `${frontmatter.title} | Egostix Media`,
    description: frontmatter.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${frontmatter.title} | Egostix Media`,
      description: frontmatter.description,
      url: canonicalUrl,
      type: "article",
      publishedTime: frontmatter.publishedAt || frontmatter.date,
      authors: ["Egostix Media"],
      siteName: "Egostix Media",
      images: frontmatter.coverImage
        ? [
            {
              url: frontmatter.coverImage.startsWith("http")
                ? frontmatter.coverImage
                : `https://media.egostix.com${frontmatter.coverImage}`,
              alt: frontmatter.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${frontmatter.title} | Egostix Media`,
      description: frontmatter.description,
      creator: "@egostix",
    },
  };
}

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), "contents");
  const files = (await fs.readdir(dir)).filter((filename) =>
    filename.endsWith(".mdx"),
  );

  return files.map((filename) => ({
    blogSlug: filename.replace(".mdx", ""),
  }));
}

const BlogPost = async ({ params }) => {
  const { blogSlug } = params;

  const filePath = path.join(process.cwd(), "contents", `${blogSlug}.mdx`);
  const fileContent = await fs.readFile(filePath, "utf-8");

  const { content, frontmatter } = await compileMDX({
    source: fileContent,
    options: {
      parseFrontmatter: true,
    },
    components,
  });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.publishedAt || frontmatter.date,
    author: {
      "@type": "Organization",
      name: "Egostix Media",
      url: "https://media.egostix.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Egostix Engineering Pvt. Ltd.",
      url: "https://egostix.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://media.egostix.com/blog/${blogSlug}`,
    },
  };

  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={articleSchema} />
      <article className="mx-auto max-w-3xl px-6 pt-8">
        <Link
          href="/blog"
          aria-label="Back to blog"
          className="key key--sm mb-10"
        >
          <ArrowUpLeft size={16} />
          <span>Back to blog</span>
        </Link>

        <header className="space-y-5 border-b border-[var(--color-rule)] pb-10">
          <time className="block font-mono text-xs text-[var(--color-muted)] tabular">
            {frontmatter.date}
          </time>
          <h1 className="font-display text-[clamp(2rem,1.5rem+2vw,3.25rem)] font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            {frontmatter.title}
          </h1>
          <p className="text-lg leading-relaxed text-[var(--color-ink-2)]">
            {frontmatter.description}
          </p>
        </header>

        {frontmatter.coverImage ? (
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.coverAlt || frontmatter.title}
            caption={frontmatter.coverCaption}
            priority
          />
        ) : null}

        <div className="mt-10 space-y-6 text-base leading-7 text-[var(--color-ink-2)] [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[var(--color-ink)] [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-[var(--color-ink)]">
          {content}
        </div>
      </article>
    </main>
  );
};

export default BlogPost;
