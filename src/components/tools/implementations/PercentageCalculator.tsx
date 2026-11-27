"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/tools/SectionHeading";
import { Icon, type IconName } from "@/components/tools/icons";

type Mode = "discount" | "of" | "ratio" | "change" | "reverse";

type Field = { label: string; ph: string; chips?: "amount" | number[] };

const modes: {
  id: Mode;
  label: string;
  icon: IconName;
  title: string;
  hint: string;
  a: Field;
  b: Field;
  defaults: [string, string];
}[] = [
  {
    id: "of",
    label: "X% of Y",
    icon: "percent",
    title: "What is X% of a number?",
    hint: "Tax, tips, commissions and more.",
    defaults: ["15", "200"],
    a: { label: "Percentage (%)", ph: "15", chips: [5, 10, 15, 20, 25, 50] },
    b: { label: "Of number", ph: "200", chips: "amount" },
  },
  {
    id: "ratio",
    label: "X is what % of Y",
    icon: "pie",
    title: "What percent of one number is another?",
    hint: "Test scores, budget shares and ratios.",
    defaults: ["18", "24"],
    a: { label: "Value", ph: "18" },
    b: { label: "Total", ph: "24" },
  },
  {
    id: "change",
    label: "% change",
    icon: "trendingUp",
    title: "By what percent did the value change?",
    hint: "Price increases, salary raises and growth.",
    defaults: ["80", "92"],
    a: { label: "From", ph: "80" },
    b: { label: "To", ph: "92" },
  },
  {
    id: "discount",
    label: "Discount",
    icon: "tag",
    title: "How much will I pay after the discount?",
    hint: "Enter the price and the discount.",
    defaults: ["100", "15"],
    a: { label: "Original price ($)", ph: "349", chips: "amount" },
    b: { label: "Discount (%)", ph: "30", chips: [10, 15, 20, 25, 30, 50] },
  },
  {
    id: "reverse",
    label: "Reverse %",
    icon: "undo",
    title: "What was the amount before the percentage was added?",
    hint: "Price before tax, salary before a raise.",
    defaults: ["1080", "8"],
    a: { label: "Final amount ($)", ph: "1080", chips: "amount" },
    b: { label: "Percentage added (%)", ph: "8", chips: [5, 8, 10, 15, 20] },
  },
];

const amountChips = [100, 500, 1000, 5000];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  { icon: "percent", title: "Percentage of a number", formula: "result = number × p ÷ 100", example: "15% of $2,500 is 2,500 × 15 ÷ 100 = $375." },
  { icon: "tag", title: "Store discount", formula: "after discount = price × (1 − p ÷ 100)", example: "$349 shoes at 30% off: you save $104.70 and pay $244.30." },
  { icon: "pie", title: "What percent is", formula: "p = value ÷ total × 100", example: "18 points out of 24 is 75%." },
  { icon: "trendingUp", title: "Percentage change", formula: "change = (new − old) ÷ old × 100", example: "A price rising from $80 to $92 is a 15% increase." },
  { icon: "undo", title: "Reverse percentage", formula: "base = amount ÷ (1 + p ÷ 100)", example: "$1,080 including 8% tax was $1,000 before tax." },
];


const fmt = (n: number, digits = 4) =>
  n.toLocaleString("en-US", { maximumFractionDigits: digits });
const money = (n: number) => `$${fmt(n, 2)}`;

type Step = { text: string; math: string };
type Result =
  | { error: string }
  | {
      value: string;
      label: string;
      steps: Step[];
      rows?: { label: string; value: string }[];
      trend?: "up" | "down" | "flat";
    };

function compute(mode: Mode, a: number, b: number): Result {
  if (mode === "discount") {
    const save = (a * b) / 100;
    const pay = a - save;
    return {
      value: money(pay),
      label: "You pay",
      rows: [
        { label: "You save", value: money(save) },
        { label: "Original price", value: money(a) },
      ],
      steps: [
        { text: "Discount amount", math: `${fmt(a)} × ${fmt(b)} ÷ 100 = ${fmt(save)}` },
        { text: "Price after discount", math: `${fmt(a)} − ${fmt(save)} = ${fmt(pay)}` },
      ],
    };
  }
  if (mode === "of") {
    const r = (a / 100) * b;
    return {
      value: fmt(r),
      label: `${fmt(a)}% of ${fmt(b)} is`,
      rows: [
        { label: `${fmt(b)} + ${fmt(a)}%`, value: fmt(b + r) },
        { label: `${fmt(b)} − ${fmt(a)}%`, value: fmt(b - r) },
      ],
      steps: [
        { text: "Convert the percentage to a decimal", math: `${fmt(a)} ÷ 100 = ${fmt(a / 100)}` },
        { text: "Multiply by the number", math: `${fmt(a / 100)} × ${fmt(b)} = ${fmt(r)}` },
      ],
    };
  }
  if (mode === "ratio") {
    if (b === 0) return { error: "Total can't be zero." };
    const r = (a / b) * 100;
    return {
      value: `${fmt(r)}%`,
      label: `${fmt(a)} out of ${fmt(b)} is`,
      rows: [
        { label: "Remaining", value: fmt(b - a) },
        { label: "Remaining (%)", value: `${fmt(100 - r)}%` },
      ],
      steps: [
        { text: "Divide the value by the total", math: `${fmt(a)} ÷ ${fmt(b)} = ${fmt(a / b)}` },
        { text: "Multiply by 100", math: `${fmt(a / b)} × 100 = ${fmt(r)}%` },
      ],
    };
  }
  if (mode === "change") {
    if (a === 0) return { error: "Starting value can't be zero." };
    const r = ((b - a) / Math.abs(a)) * 100;
    const sign = r > 0 ? "+" : "";
    return {
      value: `${fmt(Math.abs(r))}%`,
      trend: r > 0 ? "up" : r < 0 ? "down" : "flat",
      label: r > 0 ? "Increase of" : r < 0 ? "Decrease of" : "No change",
      rows: [
        { label: "Difference", value: `${sign}${fmt(b - a)}` },
        { label: "New value is", value: `${fmt((b / a) * 100)}% of the old` },
      ],
      steps: [
        { text: "Find the difference", math: `${fmt(b)} − ${fmt(a)} = ${fmt(b - a)}` },
        { text: "Divide by the starting value", math: `${fmt(b - a)} ÷ |${fmt(a)}| = ${fmt((b - a) / Math.abs(a))}` },
        { text: "Multiply by 100", math: `${sign}${fmt(r)}%` },
      ],
    };
  }
  if (b === -100) return { error: "Percentage can't be −100%." };
  const mult = 1 + b / 100;
  const base = a / mult;
  return {
    value: money(base),
    label: `Amount before +${fmt(b)}%`,
    rows: [
      { label: "Percentage added", value: money(a - base) },
      ...(b < 100 ? [{ label: `Price before a ${fmt(b)}% discount`, value: money(a / (1 - b / 100)) }] : []),
    ],
    steps: [
      { text: "Multiplier", math: `1 + ${fmt(b)} ÷ 100 = ${fmt(mult)}` },
      { text: "Divide the amount by the multiplier", math: `${fmt(a)} ÷ ${fmt(mult)} = ${fmt(base)}` },
    ],
  };
}

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>(modes[0].id);
  const [a, setA] = useState(modes[0].defaults[0]);
  const [b, setB] = useState(modes[0].defaults[1]);
  const [copied, setCopied] = useState(false);

  const cfg = modes.find((m) => m.id === mode)!;
  const na = parseFloat(a);
  const nb = parseFloat(b);
  const ready = a !== "" && b !== "" && Number.isFinite(na) && Number.isFinite(nb);
  const result = ready ? compute(mode, na, nb) : null;

  const copy = async () => {
    if (!result || "error" in result) return;
    try {
      await navigator.clipboard.writeText(result.value.replace(/[,$]/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const swap = () => {
    setA(b);
    setB(a);
  };

  const reset = () => {
    setA("");
    setB("");
  };

  const chipCls = (active: boolean) =>
    `rounded-full border px-3 py-1 font-mono text-sm transition-colors ${
      active
        ? "border-accent bg-accent text-white"
        : "border-border bg-card text-foreground hover:border-accent hover:text-accent"
    }`;

  const iconBtn =
    "grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-foreground";

  const valueCls =
    result && "trend" in result
      ? result.trend === "up"
        ? "text-emerald-300"
        : result.trend === "down"
          ? "text-rose-300"
          : "text-panel-accent"
      : "text-panel-accent";

  const fields = [
    { ...cfg.a, id: "field-a", value: a, set: setA },
    { ...cfg.b, id: "field-b", value: b, set: setB },
  ];

  return (
    <div>
      <div role="tablist" aria-label="Calculator mode" className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {modes.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              id={`tab-${m.id}`}
              aria-selected={active}
              aria-controls="calc-panel"
              onClick={() => {
                if (active) return;
                setMode(m.id);
                setA(m.defaults[0]);
                setB(m.defaults[1]);
              }}
              className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                active
                  ? "border-accent bg-card shadow-md shadow-accent/10"
                  : "border-transparent bg-secondary hover:border-border hover:bg-card"
              }`}
            >
              <span
                className={`grid size-9 place-items-center rounded-lg ${
                  active ? "bg-accent text-white" : "bg-card text-muted-foreground"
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

      <section
        id="calc-panel"
        role="tabpanel"
        aria-labelledby={`tab-${mode}`}
        className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      >
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-light text-accent">
                <Icon name={cfg.icon} className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{cfg.title}</h2>
                <p className="text-sm text-muted-foreground">{cfg.hint}</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-1">
              <button type="button" onClick={swap} aria-label="Swap values" title="Swap values" className={iconBtn}>
                <Icon name="swap" />
              </button>
              <button type="button" onClick={reset} aria-label="Clear values" title="Clear values" className={iconBtn}>
                <Icon name="eraser" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-6">
            {fields.map((f) => {
              const chips = f.chips === "amount" ? amountChips : (f.chips ?? []);
              return (
                <div key={f.id}>
                  <label
                    htmlFor={f.id}
                    className="mb-2 block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type="number"
                    inputMode="decimal"
                    value={f.value}
                    onChange={(e) => f.set(e.target.value)}
                    placeholder={f.ph}
                    className="w-full rounded-xl border border-border bg-card px-4 py-3 font-mono text-2xl text-foreground placeholder:text-muted-foreground/60 transition-all focus:border-accent focus:bg-card focus:ring-4 focus:ring-accent/15 focus:outline-none"
                  />
                  {chips.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {chips.map((p) => {
                        const active = f.value === String(p);
                        return (
                          <button
                            key={p}
                            type="button"
                            aria-pressed={active}
                            onClick={() => f.set(String(p))}
                            className={chipCls(active)}
                          >
                            {f.chips === "amount"
                              ? `$${p.toLocaleString("en-US")}`
                              : `${mode === "discount" ? "−" : ""}${p}%`}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="rounded-3xl bg-result-gradient p-6 text-panel-foreground shadow-lg shadow-accent/20 sm:p-8"
        >
          {!result ? (
            <p className="text-sm text-panel-foreground/70">Enter both values to see the result.</p>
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
        </div>
      </section>

      <section aria-labelledby="percentage-formulas" className="mt-20">
        <SectionHeading id="percentage-formulas" icon="sigma" size="lg">
          Formulas and examples
        </SectionHeading>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {formulas.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <Icon name={f.icon} className="size-4 text-accent" />
                {f.title}
              </h3>
              <p className="mt-3 rounded-lg bg-secondary px-3 py-2 font-mono text-sm text-foreground">{f.formula}</p>
              <p className="mt-3 text-sm text-muted-foreground">{f.example}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
