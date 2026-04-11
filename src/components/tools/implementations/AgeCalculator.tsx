"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none";

function formatLocalDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseLocalDate(s: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  if (!y || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

function calendarDaysBetween(a: Date, b: Date): number {
  const u1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const u2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.floor((u2 - u1) / 86400000);
}

function diffYMD(from: Date, to: Date): { years: number; months: number; days: number } {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  if (days < 0) {
    months--;
    const prevLast = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
    days += prevLast;
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
}

function daysUntilNextBirthday(birth: Date, from: Date): number | null {
  const fromDay = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let next = new Date(fromDay.getFullYear(), birth.getMonth(), birth.getDate());
  if (next < fromDay) {
    next = new Date(fromDay.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }
  return calendarDaysBetween(fromDay, next);
}

function zodiacSign(birth: Date): string {
  const m = birth.getMonth() + 1;
  const d = birth.getDate();
  if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return "Aries";
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return "Taurus";
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return "Gemini";
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return "Cancer";
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return "Leo";
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return "Virgo";
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return "Libra";
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return "Scorpio";
  if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return "Sagittarius";
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return "Capricorn";
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return "Aquarius";
  return "Pisces";
}

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [asOf, setAsOf] = useState(() => formatLocalDate(new Date()));

  const birth = parseLocalDate(dob);
  const end = parseLocalDate(asOf);
  const valid = birth && end && end >= birth;

  let ymd = { years: 0, months: 0, days: 0 };
  let totalDays = 0;
  let totalWeeks = 0;
  let totalMonthsLived = 0;
  let countdown: number | null = null;
  let sign = "";

  if (valid && birth && end) {
    ymd = diffYMD(birth, end);
    totalDays = calendarDaysBetween(birth, end);
    totalWeeks = Math.floor(totalDays / 7);
    totalMonthsLived = ymd.years * 12 + ymd.months;
    countdown = daysUntilNextBirthday(birth, end);
    sign = zodiacSign(birth);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 p-4">
        <label htmlFor="age-dob" className="mb-1 block text-sm font-medium text-gray-700">
          Date of birth
        </label>
        <input
          id="age-dob"
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className={inputCls}
        />
      </div>

      <div className="rounded-lg border border-gray-200 p-4">
        <label htmlFor="age-asof" className="mb-1 block text-sm font-medium text-gray-700">
          Calculate as of
        </label>
        <input
          id="age-asof"
          type="date"
          value={asOf}
          onChange={(e) => setAsOf(e.target.value)}
          className={inputCls}
        />
      </div>

      {dob && end && birth && end < birth && (
        <p className="text-sm text-red-600">The &quot;as of&quot; date must be on or after the date of birth.</p>
      )}

      {valid && (
        <div className="space-y-4">
          <div className="rounded-lg border border-gray-200 p-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-800">Exact age</h3>
            <div className="rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700">
              {ymd.years} years, {ymd.months} months, {ymd.days} days
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 p-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-800">Totals</h3>
            <div className="space-y-2">
              <div>
                <span className="text-sm text-gray-600">Days lived</span>
                <div className="rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700">
                  {totalDays.toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Weeks lived</span>
                <div className="rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700">
                  {totalWeeks.toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Total months lived</span>
                <div className="rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700">
                  {totalMonthsLived.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 p-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-800">Next birthday</h3>
            <div className="rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700">
              {countdown === 0
                ? "Today is the birthday"
                : `${countdown} day${countdown === 1 ? "" : "s"} until next birthday`}
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 p-4">
            <h3 className="mb-2 text-sm font-semibold text-gray-800">Zodiac (tropical)</h3>
            <div className="rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700">
              {sign}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
