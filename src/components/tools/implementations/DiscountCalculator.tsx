"use client";

import { useState } from "react";
import type { IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  NumberField,
  ResultPanel,
  type CalcResult,
} from "@/components/tools/calculator-ui";

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "tag",
    title: "Amount saved",
    formula: "savings = price × discount ÷ 100",
    example: "$80 jacket at 25% off: you save 80 × 25 ÷ 100 = $20.",
  },
  {
    icon: "percent",
    title: "Sale price",
    formula: "final = price − savings",
    example: "$80 − $20 = $60 to pay. Same as price × (1 − discount ÷ 100).",
  },
  {
    icon: "trendingUp",
    title: "Stacking discounts",
    formula: "apply each % to the current price",
    example: "20% then 10% off $100 is $80, then $72 — not 30% off ($70).",
  },
  {
    icon: "info",
    title: "Currency-agnostic",
    formula: "same math in any currency",
    example: "Enter the number from the price tag; the result uses the same units.",
  },
];

const money = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt = (n: number, digits = 2) =>
  n.toLocaleString("en-US", { maximumFractionDigits: digits });

function compute(original: number, discount: number): CalcResult {
  if (original < 0) return { error: "Price can't be negative." };
  if (discount < 0 || discount > 100) return { error: "Discount must be between 0 and 100%." };

  const savings = (original * discount) / 100;
  const finalPrice = original - savings;
  const paidPct = 100 - discount;

  return {
    label: "You pay",
    value: money(finalPrice),
    copyValue: finalPrice.toFixed(2),
    rows: [
      { label: "You save", value: money(savings) },
      { label: "Original price", value: money(original) },
      { label: "You pay (%)", value: `${fmt(paidPct)}% of original` },
    ],
    steps: [
      { text: "Discount amount", math: `${fmt(original)} × ${fmt(discount)} ÷ 100 = ${fmt(savings)}` },
      { text: "Price after discount", math: `${fmt(original)} − ${fmt(savings)} = ${fmt(finalPrice)}` },
    ],
  };
}

export default function DiscountCalculator() {
  const [original, setOriginal] = useState("99.99");
  const [discount, setDiscount] = useState("20");

  const o = parseFloat(original);
  const d = parseFloat(discount);
  const ready =
    original.trim() !== "" &&
    discount.trim() !== "" &&
    Number.isFinite(o) &&
    Number.isFinite(d);
  const result = ready ? compute(o, d) : null;

  return (
    <div>
      <CalcPanel
        icon="tag"
        title="How much will I pay after the discount?"
        hint="Enter the original price and the percent off. Results update as you type."
        actions={
          <IconButton
            icon="eraser"
            label="Clear values"
            onClick={() => {
              setOriginal("");
              setDiscount("");
            }}
          />
        }
        result={<ResultPanel result={result} emptyText="Enter a price and discount to see the sale price." />}
      >
        <NumberField
          id="disc-original"
          label="Original price"
          value={original}
          onChange={setOriginal}
          placeholder="99.99"
          chips={[10, 25, 50, 100, 250].map((n) => ({
            label: String(n),
            value: String(n),
          }))}
        />
        <NumberField
          id="disc-pct"
          label="Discount (%)"
          value={discount}
          onChange={setDiscount}
          placeholder="20"
          chips={[5, 10, 15, 20, 25, 50].map((n) => ({
            label: `−${n}%`,
            value: String(n),
          }))}
        />
      </CalcPanel>

      <FormulaCards id="discount-formulas" items={formulas} />
    </div>
  );
}
