"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const cardCls = "rounded-lg border border-border p-4";
const h3Cls = "text-sm font-semibold text-foreground/80";

function parseNums(s: string): number[] {
  return s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

function parseWeights(s: string): number[] {
  return s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n) && n >= 0);
}

function mean(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function median(nums: number[]): number {
  const a = [...nums].sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m]! : (a[m - 1]! + a[m]!) / 2;
}

function modes(nums: number[]): number[] {
  const freq = new Map<number, number>();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);
  let max = 0;
  for (const c of freq.values()) max = Math.max(max, c);
  const out: number[] = [];
  for (const [k, c] of freq) if (c === max) out.push(k);
  out.sort((x, y) => x - y);
  return out;
}

function geometricMean(nums: number[]): number | null {
  if (nums.length === 0) return null;
  if (nums.some((x) => x <= 0)) return null;
  const logSum = nums.reduce((acc, x) => acc + Math.log(x), 0);
  return Math.exp(logSum / nums.length);
}

function harmonicMean(nums: number[]): number | null {
  if (nums.length === 0) return null;
  if (nums.some((x) => x === 0)) return null;
  const inv = nums.reduce((acc, x) => acc + 1 / x, 0);
  return nums.length / inv;
}

export default function AverageCalculator() {
  const [valuesRaw, setValuesRaw] = useState("2, 4, 8");
  const [weightsRaw, setWeightsRaw] = useState("1, 1, 2");

  const nums = parseNums(valuesRaw);
  const weights = parseWeights(weightsRaw);
  const sorted = [...nums].sort((a, b) => a - b);
  const n = nums.length;
  const arithmetic = n ? mean(nums) : null;
  const weighted =
    n && weights.length === n && weights.some((w) => w > 0)
      ? nums.reduce((acc, x, i) => acc + x * weights[i]!, 0) / weights.reduce((a, b) => a + b, 0)
      : null;
  const geo = n ? geometricMean(nums) : null;
  const harm = n ? harmonicMean(nums) : null;
  const med = n ? median(nums) : null;
  const modeList = n ? modes(nums) : [];
  const range = n >= 2 ? sorted[sorted.length - 1]! - sorted[0]! : n === 1 ? 0 : null;

  const fmt = (x: number | null) =>
    x === null || !Number.isFinite(x) ? "n/a" : String(Math.round(x * 1e9) / 1e9);

  const rows: [string, string][] = [
    ["Arithmetic mean", fmt(arithmetic)],
    ["Weighted mean", fmt(weighted)],
    ["Geometric mean", fmt(geo)],
    ["Harmonic mean", fmt(harm)],
    ["Median", fmt(med)],
    ["Mode", modeList.length ? modeList.map((m) => fmt(m)).join(", ") : "n/a"],
    ["Range", fmt(range)],
  ];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className={h3Cls}>Values</h3>
        <label className={labelCls} htmlFor="avg-values">
          Numbers (comma-separated)
        </label>
        <input
          id="avg-values"
          className={inputCls}
          value={valuesRaw}
          onChange={(e) => setValuesRaw(e.target.value)}
          placeholder="1, 2, 3, 4"
        />
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Weights (optional)</h3>
        <label className={labelCls} htmlFor="avg-weights">
          Weights in the same order, comma-separated
        </label>
        <input
          id="avg-weights"
          className={inputCls}
          value={weightsRaw}
          onChange={(e) => setWeightsRaw(e.target.value)}
          placeholder="1, 1, 2, 2"
        />
        <p className="mt-2 text-xs text-foreground/50">Weighted mean appears when the count matches values and at least one weight is positive.</p>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Results</h3>
        {n === 0 ? (
          <p className="text-sm text-foreground/70">Enter at least one value.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[260px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2 pr-4 font-medium text-foreground/70">Measure</th>
                  <th className="py-2 font-medium text-foreground/70">Value</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([name, val]) => (
                  <tr key={name} className="border-b border-border/60">
                    <td className="py-2 pr-4 text-foreground">{name}</td>
                    <td className="py-2">
                      <span className={resultCls + " inline-block"}>{val}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
