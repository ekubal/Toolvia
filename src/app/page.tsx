import { getAllTools, categories, type ToolCategory } from "@/data/tools/registry";
import { ToolGrid } from "@/components/tools/ToolGrid";
import { siteConfig } from "@/lib/config";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${siteConfig.name} - Free Online Tools for Text, Dev, Math & Conversions`,
  description:
    "Free online tools: text analyzers, JSON formatter, unit converters, password generator, and more. Fast, private, no sign-up. Works in your browser.",
  alternates: { canonical: "/" },
};

const stats = [
  { value: "70+", label: "Free Tools" },
  { value: "100%", label: "Client-Side" },
  { value: "Zero", label: "Sign-Up Required" },
  { value: "5", label: "Categories" },
];

export default function Home() {
  const allTools = getAllTools();
  const categoryList = Object.entries(categories) as [ToolCategory, (typeof categories)[ToolCategory]][];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  const toolListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free Online Tools",
    numberOfItems: allTools.length,
    itemListElement: allTools.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: tool.name,
      url: `${siteConfig.url}/tools/${tool.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolListLd) }}
      />

      <section className="relative overflow-hidden border-b border-border bg-accent-light py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--color-accent)/15,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-card px-4 py-1.5 text-sm font-medium text-accent shadow-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            All tools run in your browser - nothing sent to servers
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            Free Online Tools
            <span className="mt-2 block text-accent">Built for Speed</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Text analyzers, developer utilities, unit converters, calculators, and generators.
            No sign-up, no tracking, no nonsense.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {categoryList.map(([key, cat]) => (
              <Link
                key={key}
                href={`/tools?category=${key}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-foreground sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">All Tools</h2>
          <Link
            href="/tools"
            className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            View all &rarr;
          </Link>
        </div>
        <ToolGrid tools={allTools} />
      </section>
    </>
  );
}
