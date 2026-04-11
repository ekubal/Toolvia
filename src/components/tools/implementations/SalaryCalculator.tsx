"use client";

import { useState } from "react";

type Source = "annual" | "monthly" | "weekly" | "hourly";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";

function fmtNum(n: number) {
  return n.toFixed(2);
}

export default function SalaryCalculator() {
  const [hoursWeek, setHoursWeek] = useState("40");
  const [weeksYear, setWeeksYear] = useState("52");
  const [source, setSource] = useState<Source>("annual");
  const [annualStr, setAnnualStr] = useState("");
  const [monthlyStr, setMonthlyStr] = useState("");
  const [weeklyStr, setWeeklyStr] = useState("");
  const [hourlyStr, setHourlyStr] = useState("");

  const hw = parseFloat(hoursWeek);
  const wy = parseFloat(weeksYear);
  const validParams = Number.isFinite(hw) && hw > 0 && Number.isFinite(wy) && wy > 0;

  const handleAnnual = (v: string) => {
    setSource("annual");
    setAnnualStr(v);
    const a = parseFloat(v);
    if (!validParams || v.trim() === "" || !Number.isFinite(a)) {
      setMonthlyStr("");
      setWeeklyStr("");
      setHourlyStr("");
      return;
    }
    const monthly = a / 12;
    const weekly = a / wy;
    const hourly = weekly / hw;
    setMonthlyStr(fmtNum(monthly));
    setWeeklyStr(fmtNum(weekly));
    setHourlyStr(fmtNum(hourly));
  };

  const handleMonthly = (v: string) => {
    setSource("monthly");
    setMonthlyStr(v);
    const m = parseFloat(v);
    if (!validParams || v.trim() === "" || !Number.isFinite(m)) {
      setAnnualStr("");
      setWeeklyStr("");
      setHourlyStr("");
      return;
    }
    const annual = m * 12;
    const weekly = annual / wy;
    const hourly = weekly / hw;
    setAnnualStr(fmtNum(annual));
    setWeeklyStr(fmtNum(weekly));
    setHourlyStr(fmtNum(hourly));
  };

  const handleWeekly = (v: string) => {
    setSource("weekly");
    setWeeklyStr(v);
    const w = parseFloat(v);
    if (!validParams || v.trim() === "" || !Number.isFinite(w)) {
      setAnnualStr("");
      setMonthlyStr("");
      setHourlyStr("");
      return;
    }
    const annual = w * wy;
    const monthly = annual / 12;
    const hourly = w / hw;
    setAnnualStr(fmtNum(annual));
    setMonthlyStr(fmtNum(monthly));
    setHourlyStr(fmtNum(hourly));
  };

  const handleHourly = (v: string) => {
    setSource("hourly");
    setHourlyStr(v);
    const h = parseFloat(v);
    if (!validParams || v.trim() === "" || !Number.isFinite(h)) {
      setAnnualStr("");
      setMonthlyStr("");
      setWeeklyStr("");
      return;
    }
    const weekly = h * hw;
    const annual = weekly * wy;
    const monthly = annual / 12;
    setAnnualStr(fmtNum(annual));
    setMonthlyStr(fmtNum(monthly));
    setWeeklyStr(fmtNum(weekly));
  };

  const recalcFromSource = () => {
    if (!validParams) return;
    if (source === "annual") handleAnnual(annualStr);
    else if (source === "monthly") handleMonthly(monthlyStr);
    else if (source === "weekly") handleWeekly(weeklyStr);
    else handleHourly(hourlyStr);
  };

  const dash = (s: string) => (s.trim() === "" ? "-" : s);

  return (
    <div className="space-y-4 text-foreground">
      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Work schedule</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sal-hpw" className={labelCls}>
              Hours per week
            </label>
            <input
              id="sal-hpw"
              type="number"
              min={0.01}
              step="any"
              value={hoursWeek}
              onChange={(e) => setHoursWeek(e.target.value)}
              onBlur={recalcFromSource}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sal-wpy" className={labelCls}>
              Weeks per year
            </label>
            <input
              id="sal-wpy"
              type="number"
              min={1}
              step="any"
              value={weeksYear}
              onChange={(e) => setWeeksYear(e.target.value)}
              onBlur={recalcFromSource}
              className={inputCls}
            />
          </div>
        </div>
        {!validParams && (
          <p className="mt-2 text-xs text-foreground/60">Enter positive hours per week and weeks per year.</p>
        )}
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Salary (edit any field)</h3>
        <p className="mb-3 text-xs text-foreground/60">
          Last edited field drives the others. Adjust hours or weeks then tab out to refresh.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sal-annual" className={labelCls}>
              Annual
            </label>
            <input
              id="sal-annual"
              type="text"
              inputMode="decimal"
              value={annualStr}
              onChange={(e) => handleAnnual(e.target.value)}
              placeholder="60000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sal-monthly" className={labelCls}>
              Monthly
            </label>
            <input
              id="sal-monthly"
              type="text"
              inputMode="decimal"
              value={monthlyStr}
              onChange={(e) => handleMonthly(e.target.value)}
              placeholder="5000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sal-weekly" className={labelCls}>
              Weekly
            </label>
            <input
              id="sal-weekly"
              type="text"
              inputMode="decimal"
              value={weeklyStr}
              onChange={(e) => handleWeekly(e.target.value)}
              placeholder="1153.85"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="sal-hourly" className={labelCls}>
              Hourly
            </label>
            <input
              id="sal-hourly"
              type="text"
              inputMode="decimal"
              value={hourlyStr}
              onChange={(e) => handleHourly(e.target.value)}
              placeholder="28.85"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-2 text-sm font-semibold text-foreground/80">Summary</h3>
        <div className="grid gap-2 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-foreground/70">Annual</span>
            <span className={resultCls}>{dash(annualStr)}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-foreground/70">Monthly</span>
            <span className={resultCls}>{dash(monthlyStr)}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-foreground/70">Weekly</span>
            <span className={resultCls}>{dash(weeklyStr)}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-foreground/70">Hourly</span>
            <span className={resultCls}>{dash(hourlyStr)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
