"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";

const MAX_MONTHS = 1200;

function monthsToReachGoal(current: number, monthly: number, annualRatePct: number, goal: number): number | "done" | "unreachable" {
  if (goal <= current) return "done";
  const r = annualRatePct / 100 / 12;
  let bal = current;
  for (let m = 1; m <= MAX_MONTHS; m++) {
    bal = bal * (1 + r) + monthly;
    if (bal >= goal) return m;
  }
  return "unreachable";
}

function progressBar(current: number, goal: number, width = 28) {
  if (goal <= 0) return "[" + "#".repeat(width) + "]";
  const pct = Math.min(100, Math.max(0, (current / goal) * 100));
  const filled = Math.round((pct / 100) * width);
  const empty = width - filled;
  return "[" + "#".repeat(filled) + "-".repeat(Math.max(0, empty)) + "] " + pct.toFixed(0) + "%";
}

export default function SavingsGoalCalculator() {
  const [goalStr, setGoalStr] = useState("");
  const [currentStr, setCurrentStr] = useState("");
  const [monthlyStr, setMonthlyStr] = useState("");
  const [rateStr, setRateStr] = useState("");

  const goal = parseFloat(goalStr);
  const current = parseFloat(currentStr);
  const monthly = parseFloat(monthlyStr);
  const rate = parseFloat(rateStr);

  const valid =
    goalStr.trim() !== "" &&
    currentStr.trim() !== "" &&
    monthlyStr.trim() !== "" &&
    rateStr.trim() !== "" &&
    Number.isFinite(goal) &&
    Number.isFinite(current) &&
    Number.isFinite(monthly) &&
    Number.isFinite(rate) &&
    goal > 0 &&
    current >= 0 &&
    monthly >= 0 &&
    rate >= 0;

  let result: number | "done" | "unreachable" | null = null;
  if (valid) {
    result = monthsToReachGoal(current, monthly, rate, goal);
  }

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Inputs</h3>
        <p className="mb-3 text-xs text-foreground/60">
          End-of-month model: each month balance earns interest, then your contribution is added.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sg-goal" className={labelCls}>
              Target amount
            </label>
            <input
              id="sg-goal"
              type="number"
              min={0}
              step="any"
              value={goalStr}
              onChange={(e) => setGoalStr(e.target.value)}
              placeholder="20000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sg-current" className={labelCls}>
              Current savings
            </label>
            <input
              id="sg-current"
              type="number"
              min={0}
              step="any"
              value={currentStr}
              onChange={(e) => setCurrentStr(e.target.value)}
              placeholder="3000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sg-monthly" className={labelCls}>
              Monthly contribution
            </label>
            <input
              id="sg-monthly"
              type="number"
              min={0}
              step="any"
              value={monthlyStr}
              onChange={(e) => setMonthlyStr(e.target.value)}
              placeholder="400"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sg-rate" className={labelCls}>
              Annual interest rate (%)
            </label>
            <input
              id="sg-rate"
              type="number"
              min={0}
              step="any"
              value={rateStr}
              onChange={(e) => setRateStr(e.target.value)}
              placeholder="4.5"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {!valid ? (
          <p className="text-sm text-foreground/60">Enter a positive goal, non-negative savings and contribution, and a non-negative rate.</p>
        ) : result === "done" ? (
          <p className="text-sm text-foreground/80">You already meet or exceed the goal.</p>
        ) : result === "unreachable" ? (
          <p className="text-sm text-foreground/80">
            Not reached within {MAX_MONTHS} months with these inputs. Try a higher contribution or rate.
          </p>
        ) : (
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-foreground/70">Months to goal</span>
              <span className={resultCls}>{result}</span>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium text-foreground/70">Progress toward goal (today)</p>
              <pre className="overflow-x-auto rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground">
                {progressBar(current, goal)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
