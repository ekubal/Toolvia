"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const cardCls = "rounded-lg border border-border p-4";
const h3Cls = "text-sm font-semibold text-foreground/80";

function parseNumbers(raw: string): number[] {
  return raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => Number(s))
    .filter((n) => Number.isFinite(n));
}

function mean(nums: number[]): number {
  const s = nums.reduce((a, b) => a + b, 0);
  return s / nums.length;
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

function variancePop(nums: number[], mu: number): number {
  if (nums.length === 0) return NaN;
  return nums.reduce((acc, x) => acc + (x - mu) ** 2, 0) / nums.length;
}

function varianceSample(nums: number[], mu: number): number {
  if (nums.length < 2) return NaN;
  return nums.reduce((acc, x) => acc + (x - mu) ** 2, 0) / (nums.length - 1);
}

export default function StandardDeviationCalculator() {
  const [raw, setRaw] = useState("");

  const nums = parseNumbers(raw);
  const sorted = [...nums].sort((a, b) => a - b);
  const n = nums.length;
  const sum = n ? nums.reduce((a, b) => a + b, 0) : NaN;
  const mu = n ? mean(nums) : NaN;
  const med = n ? median(nums) : NaN;
  const modeList = n ? modes(nums) : [];
  const range = n >= 2 ? sorted[sorted.length - 1]! - sorted[0]! : n === 1 ? 0 : NaN;
  const vPop = n ? variancePop(nums, mu) : NaN;
  const vSam = n ? varianceSample(nums, mu) : NaN;
  const sdPop = n ? Math.sqrt(vPop) : NaN;
  const sdSam = n >= 2 ? Math.sqrt(vSam) : NaN;

  const fmt = (x: number) => (Number.isFinite(x) ? String(Math.round(x * 1e9) / 1e9) : "n/a");

  const rows: [string, string][] = [
    ["Count", String(n)],
    ["Sum", fmt(sum)],
    ["Mean", fmt(mu)],
    ["Median", fmt(med)],
    ["Mode", modeList.length ? modeList.map(fmt).join(", ") : "n/a"],
    ["Range", fmt(range)],
    ["Variance (population)", fmt(vPop)],
    ["Variance (sample)", fmt(vSam)],
    ["Std dev (population)", fmt(sdPop)],
    ["Std dev (sample)", fmt(sdSam)],
  ];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className={h3Cls}>Data</h3>
        <label className={labelCls} htmlFor="sd-input">
          Numbers (comma-separated or one per line)
        </label>
        <textarea
          id="sd-input"
          className={inputCls + " min-h-[120px] font-mono"}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder={"1, 2, 3, 4\n5"}
        />
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Statistics</h3>
        {n === 0 ? (
          <p className="text-sm text-foreground/70">Enter at least one number.</p>
        ) : (
          <dl className="grid gap-3 sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className={labelCls}>{k}</dt>
                <dd className={resultCls}>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
