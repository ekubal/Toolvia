import { getAllTools, categories, type ToolCategory } from "@/data/tools/registry";
import { ToolGrid } from "@/components/tools/ToolGrid";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All Tools",
  description:
    "Browse our complete collection of free online tools - text analyzers, developer utilities, unit converters, generators, and more.",
};

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allTools = getAllTools();
  const activeCategory =
    category && category in categories ? (category as ToolCategory) : undefined;
  const filtered = activeCategory
    ? allTools.filter((t) => t.category === activeCategory)
    : allTools;
  const categoryList = Object.entries(categories) as [ToolCategory, (typeof categories)[ToolCategory]][];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">
        {activeCategory ? categories[activeCategory].name : "All Tools"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {activeCategory
          ? categories[activeCategory].description
          : "Browse our complete collection of free online tools."}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/tools"
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
            !activeCategory
              ? "bg-accent text-white"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          All
        </Link>
        {categoryList.map(([key, cat]) => (
          <Link
            key={key}
            href={`/tools?category=${key}`}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === key
                ? "bg-accent text-white"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat.icon} {cat.name}
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <ToolGrid tools={filtered} />
      </div>
    </div>
  );
}
