"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";

function fmtPct(n: number) {
  return (Number.isFinite(n) ? n : 0).toFixed(2) + "%";
}

function fmtMoney(n: number) {
  const sign = n < 0 ? "-" : "";
  const v = Math.abs(n);
  return sign + "$" + v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function RoiCalculator() {
  const [initialStr, setInitialStr] = useState("");
  const [finalStr, setFinalStr] = useState("");
  const [yearsStr, setYearsStr] = useState("");

  const initial = parseFloat(initialStr);
  const finalVal = parseFloat(finalStr);
  const years = parseFloat(yearsStr);

  const valid =
    initialStr.trim() !== "" &&
    finalStr.trim() !== "" &&
    yearsStr.trim() !== "" &&
    Number.isFinite(initial) &&
    Number.isFinite(finalVal) &&
    Number.isFinite(years) &&
    initial > 0 &&
    years > 0;

  let roiPct: number | null = null;
  let annualizedPct: number | null = null;
  let profit: number | null = null;

  if (valid) {
    profit = finalVal - initial;
    roiPct = (profit / initial) * 100;
    annualizedPct = (Math.pow(finalVal / initial, 1 / years) - 1) * 100;
    if (!Number.isFinite(annualizedPct)) annualizedPct = null;
  }

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Inputs</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="roi-initial" className={labelCls}>
              Initial investment
            </label>
            <input
              id="roi-initial"
              type="number"
              min={0}
              step="any"
              value={initialStr}
              onChange={(e) => setInitialStr(e.target.value)}
              placeholder="10000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="roi-final" className={labelCls}>
              Final value
            </label>
            <input
              id="roi-final"
              type="number"
              step="any"
              value={finalStr}
              onChange={(e) => setFinalStr(e.target.value)}
              placeholder="12500"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="roi-years" className={labelCls}>
              Time period (years)
            </label>
            <input
              id="roi-years"
              type="number"
              min={0.0001}
              step="any"
              value={yearsStr}
              onChange={(e) => setYearsStr(e.target.value)}
              placeholder="3"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {!valid ? (
          <p className="text-sm text-foreground/60">Enter initial investment greater than 0, final value, and a positive time period.</p>
        ) : (
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">ROI (total)</span>
              <span className={resultCls}>{fmtPct(roiPct!)}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Annualized return (CAGR)</span>
              <span className={resultCls}>{annualizedPct !== null ? fmtPct(annualizedPct) : "N/A"}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Profit or loss</span>
              <span className={resultCls}>{fmtMoney(profit!)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
