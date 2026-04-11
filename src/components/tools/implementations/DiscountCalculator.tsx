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

const PRESETS = [5, 10, 15, 20, 25, 50] as const;

export default function DiscountCalculator() {
  const [originalStr, setOriginalStr] = useState("");
  const [discountStr, setDiscountStr] = useState("");

  const original = parseFloat(originalStr);
  const discount = parseFloat(discountStr);

  const valid =
    originalStr.trim() !== "" &&
    discountStr.trim() !== "" &&
    Number.isFinite(original) &&
    Number.isFinite(discount) &&
    original >= 0 &&
    discount >= 0 &&
    discount <= 100;

  const savings = valid ? original * (discount / 100) : null;
  const finalPrice = valid ? original - savings! : null;

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Inputs</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="disc-original" className={labelCls}>
              Original price
            </label>
            <input
              id="disc-original"
              type="number"
              min={0}
              step="any"
              value={originalStr}
              onChange={(e) => setOriginalStr(e.target.value)}
              placeholder="99.99"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="disc-pct" className={labelCls}>
              Discount (%)
            </label>
            <input
              id="disc-pct"
              type="number"
              min={0}
              max={100}
              step="any"
              value={discountStr}
              onChange={(e) => setDiscountStr(e.target.value)}
              placeholder="15"
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-3">
          <p className="mb-2 text-xs font-medium text-foreground/70">Quick presets</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={btnCls}
                onClick={() => setDiscountStr(String(p))}
              >
                {p}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {!valid ? (
          <p className="text-sm text-foreground/60">Enter a non-negative price and a discount from 0 to 100.</p>
        ) : (
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Final price</span>
              <span className={resultCls}>
                $
                {finalPrice!.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">You save</span>
              <span className={resultCls}>
                $
                {savings!.toLocaleString(undefined, {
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
