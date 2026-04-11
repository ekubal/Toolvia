import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { getAllTools } from "@/data/tools/registry";
import { ToolSearch } from "./ToolSearch";

export function Header() {
  const tools = getAllTools();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white text-sm font-bold">
            TN
          </div>
          <span className="text-lg font-bold text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <ToolSearch tools={tools} />
          <nav className="hidden items-center gap-1 text-sm font-medium sm:flex">
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Home
            </Link>
            <Link
              href="/tools"
              className="rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              All Tools
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
