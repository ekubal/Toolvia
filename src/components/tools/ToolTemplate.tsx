import Link from "next/link";
import type { Tool } from "@/data/tools/registry";
import { categories, getRelatedTools } from "@/data/tools/registry";
import { ToolCard } from "./ToolCard";
import { SectionHeading } from "./SectionHeading";
import { Icon } from "./icons";

function Breadcrumb({ tool }: { tool: Tool }) {
  const category = categories[tool.category];
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
      <Link href="/" className="transition-colors hover:text-foreground">
        Home
      </Link>
      <span className="mx-2">/</span>
      <Link href="/tools" className="transition-colors hover:text-foreground">
        Tools
      </Link>
      <span className="mx-2">/</span>
      <Link href={`/tools?category=${tool.category}`} className="transition-colors hover:text-foreground">
        {category.name}
      </Link>
      <span className="mx-2">/</span>
      <span className="text-foreground">{tool.name}</span>
    </nav>
  );
}

function FaqList({ faqs }: { faqs: NonNullable<Tool["faqs"]> }) {
  return (
    <>
      {faqs.map((f) => (
        <details
          key={f.q}
          className="faq-item group rounded-xl border border-border bg-card transition hover:border-accent open:shadow-md"
        >
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
            <span className="min-w-0">{f.q}</span>
            <Icon
              name="chevronDown"
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="px-4 pb-4 text-muted-foreground">{f.a}</p>
        </details>
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}

function CustomToolTemplate({ tool, children }: { tool: Tool; children: React.ReactNode }) {
  const related = getRelatedTools(tool);

  return (
    <div className="bg-page">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <Breadcrumb tool={tool} />

        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{tool.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{tool.description}</p>
        </div>

        <div className="mt-8">{children}</div>

        <div className="mt-20 max-w-3xl space-y-16">
          <section aria-labelledby="about-tool">
            <SectionHeading id="about-tool" icon="info" size="lg">
              About This Tool
            </SectionHeading>
            <p className="mt-4 leading-relaxed text-muted-foreground">{tool.longDescription}</p>
          </section>

          {tool.faqs && tool.faqs.length > 0 && (
            <section aria-labelledby="tool-faq">
              <SectionHeading id="tool-faq" icon="help" size="lg">
                Frequently asked questions
              </SectionHeading>
              <div className="mt-6 space-y-2">
                <FaqList faqs={tool.faqs} />
              </div>
            </section>
          )}
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-tools" className="mt-20 mb-10">
            <SectionHeading id="related-tools" icon="grid" size="lg">
              Related Tools
            </SectionHeading>
            <div className="mt-6 flex flex-wrap gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/tools/${r.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 font-medium text-foreground transition hover:border-accent hover:text-accent"
                >
                  <Icon name="calculator" className="size-4 text-accent" />
                  {r.name}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function ToolTemplate({
  tool,
  children,
}: {
  tool: Tool;
  children: React.ReactNode;
}) {
  if (tool.layout === "custom") {
    return <CustomToolTemplate tool={tool}>{children}</CustomToolTemplate>;
  }

  const related = getRelatedTools(tool);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Breadcrumb tool={tool} />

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

      <section aria-labelledby="about-tool" className="mb-10">
        <div className="mb-3">
          <SectionHeading id="about-tool" icon="info">
            About This Tool
          </SectionHeading>
        </div>
        <p className="leading-relaxed text-muted-foreground">{tool.longDescription}</p>
      </section>

      {tool.faqs && tool.faqs.length > 0 && (
        <section aria-labelledby="tool-faq" className="mb-10 space-y-3">
          <SectionHeading id="tool-faq" icon="help">
            Frequently asked questions
          </SectionHeading>
          <FaqList faqs={tool.faqs} />
        </section>
      )}

      {related.length > 0 && (
        <section>
          <div className="mb-4">
            <SectionHeading icon="grid">Related Tools</SectionHeading>
          </div>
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
