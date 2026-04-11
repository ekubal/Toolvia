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
  return (
    "$" +
    n.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function MarkupCalculator() {
  const [costStr, setCostStr] = useState("");
  const [markupStr, setMarkupStr] = useState("");
  const [reverseCostStr, setReverseCostStr] = useState("");
  const [reverseSellStr, setReverseSellStr] = useState("");

  const cost = parseFloat(costStr);
  const markup = parseFloat(markupStr);
  const forwardValid =
    costStr.trim() !== "" &&
    markupStr.trim() !== "" &&
    Number.isFinite(cost) &&
    Number.isFinite(markup) &&
    cost >= 0;

  let sellingPrice: number | null = null;
  let marginPct: number | null = null;
  if (forwardValid) {
    sellingPrice = cost * (1 + markup / 100);
    marginPct = sellingPrice > 0 ? ((sellingPrice - cost) / sellingPrice) * 100 : null;
  }

  const rc = parseFloat(reverseCostStr);
  const rs = parseFloat(reverseSellStr);
  const reverseValid =
    reverseCostStr.trim() !== "" &&
    reverseSellStr.trim() !== "" &&
    Number.isFinite(rc) &&
    Number.isFinite(rs) &&
    rc > 0 &&
    rs >= 0;

  let revMarkupPct: number | null = null;
  let revMarginPct: number | null = null;
  if (reverseValid) {
    revMarkupPct = ((rs - rc) / rc) * 100;
    revMarginPct = rs > 0 ? ((rs - rc) / rs) * 100 : null;
  }

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-2 text-sm font-semibold text-foreground/80">Forward: cost and markup</h3>
        <p className="mb-3 text-xs text-foreground/60">Selling price = cost times (1 + markup%). Margin is profit divided by selling price.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="mk-cost" className={labelCls}>
              Cost
            </label>
            <input
              id="mk-cost"
              type="number"
              min={0}
              step="any"
              value={costStr}
              onChange={(e) => setCostStr(e.target.value)}
              placeholder="40"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="mk-markup" className={labelCls}>
              Markup (%)
            </label>
            <input
              id="mk-markup"
              type="number"
              step="any"
              value={markupStr}
              onChange={(e) => setMarkupStr(e.target.value)}
              placeholder="50"
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-3 space-y-2 text-sm">
          {!forwardValid ? (
            <p className="text-foreground/60">Enter non-negative cost and a markup percentage.</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-foreground/70">Selling price</span>
                <span className={resultCls}>{fmtMoney(sellingPrice!)}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-foreground/70">Profit margin</span>
                <span className={resultCls}>{marginPct !== null ? fmtPct(marginPct) : "N/A"}</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-2 text-sm font-semibold text-foreground/80">Reverse: cost and selling price</h3>
        <p className="mb-3 text-xs text-foreground/60">Derive markup on cost and margin on revenue.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="mk-rcost" className={labelCls}>
              Cost
            </label>
            <input
              id="mk-rcost"
              type="number"
              min={0}
              step="any"
              value={reverseCostStr}
              onChange={(e) => setReverseCostStr(e.target.value)}
              placeholder="40"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="mk-rsell" className={labelCls}>
              Selling price
            </label>
            <input
              id="mk-rsell"
              type="number"
              min={0}
              step="any"
              value={reverseSellStr}
              onChange={(e) => setReverseSellStr(e.target.value)}
              placeholder="60"
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-3 space-y-2 text-sm">
          {!reverseValid ? (
            <p className="text-foreground/60">Enter cost greater than 0 and a non-negative selling price.</p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-foreground/70">Markup (%)</span>
                <span className={resultCls}>{fmtPct(revMarkupPct!)}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-foreground/70">Profit margin (%)</span>
                <span className={resultCls}>{revMarginPct !== null ? fmtPct(revMarginPct) : "N/A"}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
