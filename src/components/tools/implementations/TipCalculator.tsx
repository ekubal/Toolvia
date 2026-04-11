"use client";

import { useState } from "react";

type TipPreset = 10 | 15 | 18 | 20 | 25;

const PRESETS: TipPreset[] = [10, 15, 18, 20, 25];

function fmtMoney(value: number) {
  return (
    "$" +
    value.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function TipCalculator() {
  const [bill, setBill] = useState("");
  const [tipMode, setTipMode] = useState<TipPreset | "custom">(18);
  const [customPercent, setCustomPercent] = useState("");
  const [people, setPeople] = useState("1");

  const inputCls =
    "w-full rounded-lg border border-border bg-background p-2 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
  const labelCls = "mb-1 block text-sm font-medium text-foreground";
  const resultCls =
    "rounded-lg bg-accent-light px-3 py-2 font-mono text-sm font-bold text-accent";
  const sectionCls = "rounded-lg border border-border p-4";

  const billNum = parseFloat(bill);
  const pct =
    tipMode === "custom" ? parseFloat(customPercent) : tipMode;
  const peopleNum = Math.max(1, Math.floor(parseFloat(people)) || 1);

  const billOk = Number.isFinite(billNum) && billNum >= 0 && bill.trim() !== "";
  const pctOk =
    tipMode === "custom"
      ? customPercent.trim() !== "" && Number.isFinite(pct) && pct >= 0
      : Number.isFinite(pct) && pct >= 0;
  const valid = billOk && pctOk;

  const tipAmount = valid ? billNum * (pct / 100) : null;
  const total = valid && tipAmount !== null ? billNum + tipAmount : null;
  const perPerson = valid && total !== null ? total / peopleNum : null;
  const tipPerPerson = valid && tipAmount !== null ? tipAmount / peopleNum : null;

  const pillBase =
    "rounded-full px-4 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";
  const pillActive = "bg-accent text-white";
  const pillInactive = "bg-muted text-muted-foreground";

  return (
    <div className="space-y-6">
      <div className={sectionCls}>
        <label htmlFor="bill-amount" className={labelCls}>
          Bill amount ($)
        </label>
        <input
          id="bill-amount"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="0.00"
          className={inputCls}
        />
      </div>

      <div className={sectionCls}>
        <span className={labelCls}>Tip percentage</span>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Tip percentage presets">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={tipMode === p}
              onClick={() => setTipMode(p)}
              className={`${pillBase} ${tipMode === p ? pillActive : pillInactive}`}
            >
              {p}%
            </button>
          ))}
          <button
            type="button"
            aria-pressed={tipMode === "custom"}
            onClick={() => setTipMode("custom")}
            className={`${pillBase} ${tipMode === "custom" ? pillActive : pillInactive}`}
          >
            Custom
          </button>
        </div>
        {tipMode === "custom" && (
          <div className="mt-3">
            <label htmlFor="custom-tip" className={labelCls}>
              Custom tip (%)
            </label>
            <input
              id="custom-tip"
              type="number"
              inputMode="decimal"
              min={0}
              step="0.1"
              value={customPercent}
              onChange={(e) => setCustomPercent(e.target.value)}
              placeholder="e.g. 17.5"
              className={inputCls}
            />
          </div>
        )}
      </div>

      <div className={sectionCls}>
        <label htmlFor="split-count" className={labelCls}>
          Number of people splitting
        </label>
        <input
          id="split-count"
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          className={inputCls}
        />
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Results</h3>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Tip amount</dt>
            <dd className="mt-1">
              {tipAmount !== null ? (
                <span className={resultCls}>{fmtMoney(tipAmount)}</span>
              ) : (
                <span className="text-sm text-muted-foreground">-</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Total (bill + tip)</dt>
            <dd className="mt-1">
              {total !== null ? (
                <span className={resultCls}>{fmtMoney(total)}</span>
              ) : (
                <span className="text-sm text-muted-foreground">-</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Per person</dt>
            <dd className="mt-1">
              {perPerson !== null ? (
                <span className={resultCls}>{fmtMoney(perPerson)}</span>
              ) : (
                <span className="text-sm text-muted-foreground">-</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">Tip per person</dt>
            <dd className="mt-1">
              {tipPerPerson !== null ? (
                <span className={resultCls}>{fmtMoney(tipPerPerson)}</span>
              ) : (
                <span className="text-sm text-muted-foreground">-</span>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
