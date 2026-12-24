import { promises as fs } from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import BlogList from "@/components/blog/BlogList";
import JsonLd from "@/components/global/JsonLd";

export const metadata = {
  title: "Blog & Engineering Insights | Egostix Media",
  description:
    "Systems-minded writing on AI-native websites, workflow automation, internal tools, and modern software architecture.",
  alternates: {
    canonical: "https://media.egostix.com/blog",
  },
  openGraph: {
    title: "Blog & Engineering Insights | Egostix Media",
    description:
      "Systems-minded writing on AI-native websites, workflow automation, internal tools, and modern software architecture.",
    url: "https://media.egostix.com/blog",
    type: "website",
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog & Engineering Insights | Egostix Media",
  description:
    "Systems-minded writing on AI-native websites, workflow automation, internal tools, and modern software architecture.",
  url: "https://media.egostix.com/blog",
  publisher: {
    "@type": "Organization",
    name: "Egostix Media",
    url: "https://media.egostix.com",
  },
};

export default async function Blog() {
  const dir = path.join(process.cwd(), "contents");
  const files = (await fs.readdir(dir)).filter((filename) =>
    filename.endsWith(".mdx")
  );

  const posts = await Promise.all(
    files.map(async (filename) => {
      const filePath = path.join(dir, filename);
      const content = await fs.readFile(filePath, "utf8");

      const { frontmatter } = await compileMDX({
        source: content,
        options: { parseFrontmatter: true },
      });

      return {
        slug: frontmatter.slug || filename.replace(".mdx", ""),
        ...frontmatter,
      };
    })
  );

  posts.sort((a, b) => {
    return (
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  });

  return (
    <main className="w-full py-24 bg-[var(--color-paper)] text-[var(--color-ink)]">
      <JsonLd data={blogSchema} />
      <div className="cobalt-container space-y-12">
        <section className="space-y-5 pt-6">
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,1.6rem+2.5vw,4rem)] font-semibold leading-[1.04] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Writing on business systems and modern software delivery.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-ink-2)]">
            Practical notes from Egostix Media on websites, internal tools,
            workflow automation, creator infrastructure, and operating models.
          </p>
        </section>

        <BlogList posts={posts} />
      </div>
    </main>
  );
}
