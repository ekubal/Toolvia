"use client";

import { useState } from "react";
import { Icon, type IconName } from "./icons";
import { SectionHeading } from "./SectionHeading";

// Building blocks for tools that use the "custom" layout (mode tabs, form card, result panel, formulas).

export type Step = { text: string; math: string };

export type CalcResult =
  | { error: string }
  | {
      label: string;
      value: string;
      /** Plain text put on the clipboard; defaults to `value` */
      copyValue?: string;
      rows?: { label: string; value: string }[];
      steps: Step[];
      trend?: "up" | "down" | "flat";
    };

export type ModeTab<Id extends string> = { id: Id; label: string; hint: string; icon: IconName };

export function ModeTabs<Id extends string>({
  modes,
  active,
  onChange,
  label,
}: {
  modes: ModeTab<Id>[];
  active: Id;
  onChange: (id: Id) => void;
  label: string;
}) {
  const cols = modes.length >= 5 ? "sm:grid-cols-3 lg:grid-cols-5" : modes.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  return (
    <div role="tablist" aria-label={label} className={`grid gap-2 ${cols}`}>
      {modes.map((m) => {
        const selected = m.id === active;
        return (
          <button
            key={m.id}
            type="button"
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={selected}
            aria-controls="calc-panel"
            onClick={() => !selected && onChange(m.id)}
            className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border p-3 text-left transition-all ${
              selected
                ? "border-accent bg-card shadow-md shadow-accent/10"
                : "border-transparent bg-secondary hover:border-border hover:bg-card"
            }`}
          >
            <span
              className={`grid size-9 place-items-center rounded-lg ${
                selected ? "bg-accent text-white" : "bg-card text-muted-foreground"
              }`}
            >
              <Icon name={m.icon} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-foreground">{m.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{m.hint}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

const iconBtnCls =
  "grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-foreground";

export function IconButton({ icon, label, onClick }: { icon: IconName; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={iconBtnCls}>
      <Icon name={icon} />
    </button>
  );
}

export function CalcPanel({
  tabId,
  icon,
  title,
  hint,
  actions,
  result,
  stacked = false,
  children,
}: {
  /** Set when the panel belongs to a ModeTabs tab */
  tabId?: string;
  icon: IconName;
  title: string;
  hint: string;
  actions?: React.ReactNode;
  result: React.ReactNode;
  /** Put the result below the form instead of beside it */
  stacked?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id="calc-panel"
      {...(tabId ? { role: "tabpanel", "aria-labelledby": `tab-${tabId}` } : { "aria-label": title })}
      className={`${tabId ? "mt-6 " : ""}grid items-start gap-6 ${stacked ? "" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"}`}
    >
      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-light text-accent">
              <Icon name={icon} className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
              <p className="text-sm text-muted-foreground">{hint}</p>
            </div>
          </div>
          {actions && <div className="flex shrink-0 gap-1">{actions}</div>}
        </div>
        <div className="mt-6 grid gap-6">{children}</div>
      </div>
      {result}
    </section>
  );
}

export const fieldCls =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground/60 transition-all focus:border-accent focus:ring-4 focus:ring-accent/15 focus:outline-none";

export const fieldLabelCls = "mb-2 block text-xs font-semibold tracking-wider text-muted-foreground uppercase";

export const chipCls = (active: boolean) =>
  `rounded-full border px-3 py-1 font-mono text-sm transition-colors ${
    active
      ? "border-accent bg-accent text-white"
      : "border-border bg-card text-foreground hover:border-accent hover:text-accent"
  }`;

export function NumberField({
  id,
  label,
  value,
  onChange,
  placeholder,
  chips = [],
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  chips?: { label: string; value: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className={fieldLabelCls}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${fieldCls} font-mono text-2xl`}
      />
      {chips.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {chips.map((c) => {
            const active = value === c.value;
            return (
              <button
                key={c.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(c.value)}
                className={chipCls(active)}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ResultShell({ children }: { children: React.ReactNode }) {
  return (
    <div aria-live="polite" className="rounded-3xl bg-result-gradient p-6 text-panel-foreground shadow-lg shadow-accent/20 sm:p-8">
      {children}
    </div>
  );
}

export function ResultPanel({
  result,
  emptyText = "Enter all values to see the result.",
}: {
  result: CalcResult | null;
  emptyText?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!result || "error" in result) return;
    try {
      await navigator.clipboard.writeText(result.copyValue ?? result.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const valueCls =
    result && "trend" in result
      ? result.trend === "up"
        ? "text-emerald-300"
        : result.trend === "down"
          ? "text-rose-300"
          : "text-panel-accent"
      : "text-panel-accent";

  return (
    <ResultShell>
      {!result ? (
        <p className="text-sm text-panel-foreground/70">{emptyText}</p>
      ) : "error" in result ? (
        <p className="text-sm font-medium text-rose-300">{result.error}</p>
      ) : (
        <div className="grid gap-6">
          <div className="min-w-0">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
              <p className="min-w-0 text-sm text-panel-foreground/70">{result.label}</p>
              <button
                type="button"
                onClick={copy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-panel-foreground/25 px-3 py-1 text-sm transition hover:bg-panel-foreground/10"
              >
                <Icon name="copy" />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className={`mt-2 font-mono text-5xl font-semibold break-all ${valueCls}`}>{result.value}</p>
            {result.rows && (
              <dl className="mt-6 divide-y divide-panel-foreground/15 border-y border-panel-foreground/15">
                {result.rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3 text-sm">
                    <dt className="min-w-0 text-panel-foreground/70">{r.label}</dt>
                    <dd className="font-mono">{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="rounded-2xl bg-panel-foreground/5 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Icon name="listOrdered" className="size-4 text-panel-accent" />
              How we calculated it
            </p>
            <ol className="mt-4 space-y-4">
              {result.steps.map((s, i) => (
                <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                  <span className="grid size-6 place-items-center rounded-full bg-panel-accent/20 font-mono text-xs text-panel-accent">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-panel-foreground/80">{s.text}</div>
                    <div className="mt-1 font-mono break-words">{s.math}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </ResultShell>
  );
}

export function FormulaCards({
  id,
  items,
  title = "Formulas and examples",
  icon = "sigma",
}: {
  id: string;
  items: { icon: IconName; title: string; formula: string; example: string }[];
  title?: string;
  icon?: IconName;
}) {
  return (
    <section aria-labelledby={id} className="mt-20">
      <SectionHeading id={id} icon={icon} size="lg">
        {title}
      </SectionHeading>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => (
          <div key={f.title} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="flex items-center gap-2 font-semibold text-foreground">
              <Icon name={f.icon} className="size-4 text-accent" />
              {f.title}
            </h3>
            <p className="mt-3 rounded-lg bg-secondary px-3 py-2 font-mono text-sm break-words text-foreground">{f.formula}</p>
            <p className="mt-3 text-sm text-muted-foreground">{f.example}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
