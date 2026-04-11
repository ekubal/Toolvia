import Link from "next/link";
import type { Tool } from "@/data/tools/registry";
import { categories, getRelatedTools } from "@/data/tools/registry";
import { ToolCard } from "./ToolCard";

export function ToolTemplate({
  tool,
  children,
}: {
  tool: Tool;
  children: React.ReactNode;
}) {
  const category = categories[tool.category];
  const related = getRelatedTools(tool);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/tools" className="transition-colors hover:text-foreground">
          Tools
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/tools?category=${tool.category}`}
          className="transition-colors hover:text-foreground"
        >
          {category.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{tool.name}</span>
      </nav>

      <div className="mb-8">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{tool.icon}</span>
          <h1 className="text-3xl font-bold text-foreground">{tool.name}</h1>
        </div>
        <p className="mt-2 text-lg text-muted-foreground">{tool.description}</p>
      </div>

      <div className="mb-10 rounded-xl border border-border bg-card p-6 shadow-sm">
        {children}
      </div>

      <section className="mb-10">
        <h2 className="mb-3 text-xl font-semibold text-foreground">
          About This Tool
        </h2>
        <p className="leading-relaxed text-muted-foreground">{tool.longDescription}</p>
      </section>

      {related.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Related Tools
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <ToolCard key={r.slug} tool={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
