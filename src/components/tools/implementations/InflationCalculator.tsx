"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";

function fmtMoney(n: number) {
  return (
    "$" +
    n.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function InflationCalculator() {
  const [amountStr, setAmountStr] = useState("");
  const [rateStr, setRateStr] = useState("");
  const [yearsStr, setYearsStr] = useState("");

  const amount = parseFloat(amountStr);
  const rate = parseFloat(rateStr);
  const yearsFloat = parseFloat(yearsStr);
  const years = Math.trunc(yearsFloat);

  const valid =
    amountStr.trim() !== "" &&
    rateStr.trim() !== "" &&
    yearsStr.trim() !== "" &&
    Number.isFinite(amount) &&
    Number.isFinite(rate) &&
    Number.isFinite(yearsFloat) &&
    amount >= 0 &&
    rate >= 0 &&
    yearsFloat >= 0 &&
    Number.isInteger(yearsFloat);

  const f = rate / 100;
  const futureNominal = valid ? amount * Math.pow(1 + f, years) : null;
  const purchasingPower = valid && f >= 0 ? amount / Math.pow(1 + f, years) : null;
  const impact = valid && purchasingPower !== null ? amount - purchasingPower : null;

  const rows: { year: number; nominal: number; pp: number }[] = [];
  if (valid) {
    const cap = years;
    for (let y = 0; y <= cap; y++) {
      rows.push({
        year: y,
        nominal: amount * Math.pow(1 + f, y),
        pp: f >= 0 && y >= 0 ? amount / Math.pow(1 + f, y) : amount,
      });
    }
  }

  const displayRows = rows.slice(0, 10);
  const hasMore = rows.length > 10;

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Inputs</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="inf-amount" className={labelCls}>
              Initial amount
            </label>
            <input
              id="inf-amount"
              type="number"
              min={0}
              step="any"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              placeholder="1000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="inf-rate" className={labelCls}>
              Annual inflation rate (%)
            </label>
            <input
              id="inf-rate"
              type="number"
              min={0}
              step="any"
              value={rateStr}
              onChange={(e) => setRateStr(e.target.value)}
              placeholder="3"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="inf-years" className={labelCls}>
              Number of years
            </label>
            <input
              id="inf-years"
              type="number"
              min={0}
              step={1}
              value={yearsStr}
              onChange={(e) => setYearsStr(e.target.value)}
              placeholder="10"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {!valid ? (
          <p className="text-sm text-foreground/60">Enter a non-negative amount, non-negative inflation rate, and a whole number of years (0 or more).</p>
        ) : (
          <div className="space-y-3 text-sm">
            <p className="text-xs text-foreground/60">
              Future nominal is what you need after inflation to match today&apos;s purchasing power. Purchasing power is what your initial amount is worth in today&apos;s dollars after inflation.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Future nominal (same buying power)</span>
              <span className={resultCls}>{fmtMoney(futureNominal!)}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Purchasing power of initial amount</span>
              <span className={resultCls}>{fmtMoney(purchasingPower!)}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Total inflation impact (lost buying power)</span>
              <span className={resultCls}>{fmtMoney(Math.max(0, impact!))}</span>
            </div>
          </div>
        )}
      </div>

      {valid && (
        <div className={sectionCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Year-by-year (first 10 rows)</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border text-foreground/70">
                  <th className="py-2 pr-2 font-medium">Year</th>
                  <th className="py-2 pr-2 font-medium">Future nominal</th>
                  <th className="py-2 font-medium">Purchasing power</th>
                </tr>
              </thead>
              <tbody>
                {displayRows.map((row) => (
                  <tr key={row.year} className="border-b border-border/60">
                    <td className="py-2 pr-2 font-mono">{row.year}</td>
                    <td className="py-2 pr-2 font-mono">{fmtMoney(row.nominal)}</td>
                    <td className="py-2 font-mono">{fmtMoney(row.pp)}</td>
                  </tr>
                ))}
                {hasMore && (
                  <tr>
                    <td colSpan={3} className="py-2 font-mono text-foreground/60">
                      ...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
