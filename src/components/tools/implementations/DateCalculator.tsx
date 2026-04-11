"use client";

import { useMemo, useState } from "react";

function parseLocalDate(s: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

function utcDayNumber(d: Date): number {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}

function dayDiffSigned(a: Date, b: Date): number {
  return Math.round((utcDayNumber(b) - utcDayNumber(a)) / 86400000);
}

function calendarMonthsAndDays(earlier: Date, later: Date): { months: number; days: number } {
  let months = 0;
  const cur = new Date(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
  while (true) {
    const next = new Date(cur);
    next.setMonth(next.getMonth() + 1);
    if (next > later) break;
    months++;
    cur.setTime(next.getTime());
  }
  const days = dayDiffSigned(cur, later);
  return { months, days };
}

function calendarYearsAndDays(earlier: Date, later: Date): { years: number; days: number } {
  let years = 0;
  const cur = new Date(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
  while (true) {
    const next = new Date(cur);
    next.setFullYear(next.getFullYear() + 1);
    if (next > later) break;
    years++;
    cur.setTime(next.getTime());
  }
  const days = dayDiffSigned(cur, later);
  return { years, days };
}

function businessDaysInclusive(a: Date, b: Date): number {
  const earlier = a <= b ? a : b;
  const later = a <= b ? b : a;
  let count = 0;
  const cur = new Date(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
  const end = new Date(later.getFullYear(), later.getMonth(), later.getDate());
  while (cur <= end) {
    const wd = cur.getDay();
    if (wd !== 0 && wd !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

export default function DateCalculator() {
  const [betweenStart, setBetweenStart] = useState("");
  const [betweenEnd, setBetweenEnd] = useState("");

  const [addStart, setAddStart] = useState("");
  const [addDaysRaw, setAddDaysRaw] = useState("");
  const [addMode, setAddMode] = useState<"add" | "subtract">("add");

  const inputCls =
    "w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none";
  const labelCls = "mb-1 block text-sm font-medium text-gray-700";
  const resultCls = "rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700";

  const betweenStats = useMemo(() => {
    const s = parseLocalDate(betweenStart);
    const e = parseLocalDate(betweenEnd);
    if (!s || !e) return null;
    const totalSigned = dayDiffSigned(s, e);
    const total = Math.abs(totalSigned);
    const earlier = s <= e ? s : e;
    const later = s <= e ? e : s;
    const weeks = Math.floor(total / 7);
    const remWeekDays = total % 7;
    const { months, days: remMonthDays } = calendarMonthsAndDays(earlier, later);
    const { years, days: remYearDays } = calendarYearsAndDays(earlier, later);
    const biz = businessDaysInclusive(s, e);
    return { total, weeks, remWeekDays, months, remMonthDays, years, remYearDays, biz };
  }, [betweenStart, betweenEnd]);

  const addResult = useMemo(() => {
    const s = parseLocalDate(addStart);
    const n = parseInt(addDaysRaw, 10);
    if (!s || !Number.isFinite(n) || n < 0) return null;
    const out = new Date(s.getFullYear(), s.getMonth(), s.getDate());
    out.setDate(out.getDate() + (addMode === "add" ? n : -n));
    return out;
  }, [addStart, addDaysRaw, addMode]);

  const formattedResult =
    addResult &&
    addResult.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Days Between Dates</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="date-between-start" className={labelCls}>
              Start date
            </label>
            <input
              id="date-between-start"
              type="date"
              value={betweenStart}
              onChange={(e) => setBetweenStart(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="date-between-end" className={labelCls}>
              End date
            </label>
            <input
              id="date-between-end"
              type="date"
              value={betweenEnd}
              onChange={(e) => setBetweenEnd(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        {betweenStats && (
          <dl className="mt-4 space-y-2 text-sm text-gray-600">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt>Total days</dt>
              <dd className={resultCls}>{betweenStats.total}</dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt>Weeks + days</dt>
              <dd className={resultCls}>
                {betweenStats.weeks} w, {betweenStats.remWeekDays} d
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt>Months + days</dt>
              <dd className={resultCls}>
                {betweenStats.months} mo, {betweenStats.remMonthDays} d
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt>Years + days</dt>
              <dd className={resultCls}>
                {betweenStats.years} y, {betweenStats.remYearDays} d
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt>Business days (Mon–Fri, inclusive)</dt>
              <dd className={resultCls}>{betweenStats.biz}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Add or Subtract Days</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="date-add-start" className={labelCls}>
              Start date
            </label>
            <input
              id="date-add-start"
              type="date"
              value={addStart}
              onChange={(e) => setAddStart(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="date-add-days" className={labelCls}>
              Number of days
            </label>
            <input
              id="date-add-days"
              type="number"
              min={0}
              inputMode="numeric"
              value={addDaysRaw}
              onChange={(e) => setAddDaysRaw(e.target.value)}
              placeholder="0"
              className={inputCls}
            />
          </div>
        </div>
        <fieldset className="mt-4">
          <legend className={labelCls}>Operation</legend>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            <label htmlFor="date-op-add" className="inline-flex cursor-pointer items-center gap-2">
              <input
                id="date-op-add"
                type="radio"
                name="date-add-mode"
                checked={addMode === "add"}
                onChange={() => setAddMode("add")}
                className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-200"
              />
              Add days
            </label>
            <label htmlFor="date-op-sub" className="inline-flex cursor-pointer items-center gap-2">
              <input
                id="date-op-sub"
                type="radio"
                name="date-add-mode"
                checked={addMode === "subtract"}
                onChange={() => setAddMode("subtract")}
                className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-200"
              />
              Subtract days
            </label>
          </div>
        </fieldset>
        {formattedResult && (
          <div className="mt-4">
            <p className="mb-1 text-sm font-medium text-gray-700">Result</p>
            <p className={resultCls}>{formattedResult}</p>
          </div>
        )}
      </div>
    </div>
  );
}
