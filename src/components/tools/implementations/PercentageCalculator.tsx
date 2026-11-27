"use client";

import { useState } from "react";
import type { IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  ModeTabs,
  NumberField,
  ResultPanel,
  type CalcResult,
} from "@/components/tools/calculator-ui";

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

function compute(mode: Mode, a: number, b: number): CalcResult {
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

  const cfg = modes.find((m) => m.id === mode)!;
  const na = parseFloat(a);
  const nb = parseFloat(b);
  const ready = a !== "" && b !== "" && Number.isFinite(na) && Number.isFinite(nb);
  const computed = ready ? compute(mode, na, nb) : null;
  const result =
    computed && !("error" in computed) ? { ...computed, copyValue: computed.value.replace(/[,$]/g, "") } : computed;

  const chipsFor = (chips: Field["chips"]) =>
    chips === "amount"
      ? amountChips.map((p) => ({ label: `$${p.toLocaleString("en-US")}`, value: String(p) }))
      : (chips ?? []).map((p) => ({ label: `${mode === "discount" ? "−" : ""}${p}%`, value: String(p) }));

  return (
    <div>
      <ModeTabs
        label="Calculator mode"
        modes={modes}
        active={mode}
        onChange={(id) => {
          const next = modes.find((m) => m.id === id)!;
          setMode(id);
          setA(next.defaults[0]);
          setB(next.defaults[1]);
        }}
      />

      <CalcPanel
        tabId={mode}
        icon={cfg.icon}
        title={cfg.title}
        hint={cfg.hint}
        actions={
          <>
            <IconButton
              icon="swap"
              label="Swap values"
              onClick={() => {
                setA(b);
                setB(a);
              }}
            />
            <IconButton
              icon="eraser"
              label="Clear values"
              onClick={() => {
                setA("");
                setB("");
              }}
            />
          </>
        }
        result={<ResultPanel result={result} emptyText="Enter both values to see the result." />}
      >
        <NumberField id="field-a" label={cfg.a.label} value={a} onChange={setA} placeholder={cfg.a.ph} chips={chipsFor(cfg.a.chips)} />
        <NumberField id="field-b" label={cfg.b.label} value={b} onChange={setB} placeholder={cfg.b.ph} chips={chipsFor(cfg.b.chips)} />
      </CalcPanel>

      <FormulaCards id="percentage-formulas" items={formulas} />
    </div>
  );
}
