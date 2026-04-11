"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";
const btnCls =
  "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors";

const PRESETS = [
  { label: "0%", value: 0 },
  { label: "4%", value: 4 },
  { label: "5%", value: 5 },
  { label: "6%", value: 6 },
  { label: "6.25%", value: 6.25 },
  { label: "7%", value: 7 },
  { label: "7.25%", value: 7.25 },
  { label: "8%", value: 8 },
  { label: "8.25%", value: 8.25 },
  { label: "8.5%", value: 8.5 },
  { label: "9%", value: 9 },
  { label: "10%", value: 10 },
] as const;

export default function SalesTaxCalculator() {
  const [preTaxStr, setPreTaxStr] = useState("");
  const [rateStr, setRateStr] = useState("");

  const preTax = parseFloat(preTaxStr);
  const rate = parseFloat(rateStr);

  const valid =
    preTaxStr.trim() !== "" &&
    rateStr.trim() !== "" &&
    Number.isFinite(preTax) &&
    Number.isFinite(rate) &&
    preTax >= 0 &&
    rate >= 0;

  const taxAmount = valid ? preTax * (rate / 100) : null;
  const total = valid ? preTax + taxAmount! : null;

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Inputs</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tax-pretax" className={labelCls}>
              Pre-tax amount
            </label>
            <input
              id="tax-pretax"
              type="number"
              min={0}
              step="any"
              value={preTaxStr}
              onChange={(e) => setPreTaxStr(e.target.value)}
              placeholder="100"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="tax-rate" className={labelCls}>
              Tax rate (%)
            </label>
            <input
              id="tax-rate"
              type="number"
              min={0}
              step="any"
              value={rateStr}
              onChange={(e) => setRateStr(e.target.value)}
              placeholder="8.25"
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-3">
          <p className="mb-2 text-xs font-medium text-foreground/70">Common US combined rate examples (varies by locality)</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={btnCls}
                onClick={() => setRateStr(String(p.value))}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {!valid ? (
          <p className="text-sm text-foreground/60">Enter a non-negative pre-tax amount and a non-negative tax rate.</p>
        ) : (
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Tax amount</span>
              <span className={resultCls}>
                $
                {taxAmount!.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Total with tax</span>
              <span className={resultCls}>
                $
                {total!.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
