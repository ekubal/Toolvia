import Link from "next/link";
import type { Tool } from "@/data/tools/registry";
import { categories } from "@/data/tools/registry";

export function ToolCard({ tool }: { tool: Tool }) {
  const category = categories[tool.category];

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="text-2xl transition-transform duration-200 group-hover:scale-110">
          {tool.icon}
        </span>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          {category.name}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
        {tool.name}
      </h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">
        {tool.description}
      </p>
    </Link>
  );
}
