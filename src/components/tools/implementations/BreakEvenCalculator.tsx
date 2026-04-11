"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";

export default function BreakEvenCalculator() {
  const [fixedStr, setFixedStr] = useState("");
  const [varStr, setVarStr] = useState("");
  const [priceStr, setPriceStr] = useState("");

  const fixed = parseFloat(fixedStr);
  const variable = parseFloat(varStr);
  const price = parseFloat(priceStr);

  const valid =
    fixedStr.trim() !== "" &&
    varStr.trim() !== "" &&
    priceStr.trim() !== "" &&
    Number.isFinite(fixed) &&
    Number.isFinite(variable) &&
    Number.isFinite(price) &&
    fixed >= 0 &&
    variable >= 0 &&
    price >= 0;

  const margin = valid ? price - variable : null;
  const marginOk = margin !== null && margin > 0;
  const beUnits = valid && marginOk ? fixed / margin! : null;
  const beRevenue = beUnits !== null && Number.isFinite(beUnits) ? beUnits * price : null;

  const barWidth = 24;
  let bar = "";
  if (valid && marginOk && beUnits !== null && beRevenue !== null && beUnits > 0) {
    const cap = Math.min(beUnits * 2, beUnits + 10);
    const u = Math.min(1, beUnits / cap);
    const filled = Math.max(1, Math.round(u * barWidth));
    bar = "[" + "|".repeat(filled) + ".".repeat(barWidth - filled) + "] break-even near " + filled + " / " + barWidth + " of sample scale";
  } else if (valid && margin !== null && margin <= 0) {
    bar = "[no profit per unit: price must exceed variable cost]";
  } else {
    bar = "[enter valid numbers to see scale]";
  }

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Inputs</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="be-fixed" className={labelCls}>
              Fixed costs
            </label>
            <input
              id="be-fixed"
              type="number"
              min={0}
              step="any"
              value={fixedStr}
              onChange={(e) => setFixedStr(e.target.value)}
              placeholder="5000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="be-var" className={labelCls}>
              Variable cost per unit
            </label>
            <input
              id="be-var"
              type="number"
              min={0}
              step="any"
              value={varStr}
              onChange={(e) => setVarStr(e.target.value)}
              placeholder="12"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="be-price" className={labelCls}>
              Price per unit
            </label>
            <input
              id="be-price"
              type="number"
              min={0}
              step="any"
              value={priceStr}
              onChange={(e) => setPriceStr(e.target.value)}
              placeholder="25"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {!valid ? (
          <p className="text-sm text-foreground/60">Enter fixed costs, variable cost per unit, and price per unit (all non-negative).</p>
        ) : !marginOk ? (
          <p className="text-sm text-foreground/80">Contribution margin per unit must be positive (price above variable cost).</p>
        ) : (
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Contribution margin per unit</span>
              <span className={resultCls}>
                $
                {margin!.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Break-even units</span>
              <span className={resultCls}>
                {Number.isFinite(beUnits!) && beUnits! % 1 !== 0
                  ? beUnits!.toLocaleString(undefined, { maximumFractionDigits: 2 })
                  : beUnits!.toLocaleString()}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Break-even revenue</span>
              <span className={resultCls}>
                $
                {beRevenue!.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium text-foreground/70">Simple scale indicator</p>
              <pre className="overflow-x-auto rounded-lg border border-border bg-background p-3 font-mono text-xs text-accent">
                {bar}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
