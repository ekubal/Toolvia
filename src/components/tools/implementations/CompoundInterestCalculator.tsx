"use client";

import { useState } from "react";

type Frequency = "12" | "4" | "1";

function balanceAt(P: number, r: number, n: number, t: number) {
  return P * Math.pow(1 + r / n, n * t);
}

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [ratePct, setRatePct] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("12");
  const [years, setYears] = useState("");

  const inputCls =
    "w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none";
  const labelCls = "mb-1 block text-sm font-medium text-gray-700";
  const resultCls = "rounded-lg bg-indigo-50 px-3 py-2 font-mono text-sm font-bold text-indigo-700";
  const sectionCls = "rounded-lg border border-gray-200 p-4";

  const P = parseFloat(principal);
  const rAnnual = parseFloat(ratePct) / 100;
  const n = parseInt(frequency, 10);
  const t = parseFloat(years);

  const valid =
    principal.trim() !== "" &&
    ratePct.trim() !== "" &&
    years.trim() !== "" &&
    Number.isFinite(P) &&
    Number.isFinite(rAnnual) &&
    Number.isFinite(t) &&
    P >= 0 &&
    t >= 0 &&
    n > 0;

  let finalAmount: number | null = null;
  let totalInterest: number | null = null;
  let earPct: number | null = null;
  const rows: { year: number; balance: number; interest: number }[] = [];

  if (valid) {
    finalAmount = balanceAt(P, rAnnual, n, t);
    totalInterest = finalAmount - P;
    earPct = (Math.pow(1 + rAnnual / n, n) - 1) * 100;
    const maxYear = Math.ceil(t);
    for (let y = 1; y <= maxYear; y++) {
      const tStart = y - 1;
      const tEnd = Math.min(y, t);
      const startBal = balanceAt(P, rAnnual, n, tStart);
      const endBal = balanceAt(P, rAnnual, n, tEnd);
      rows.push({ year: y, balance: endBal, interest: endBal - startBal });
    }
  }

  const fmt = (x: number) =>
    x.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      <div className={sectionCls}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cic-principal" className={labelCls}>
              Principal amount
            </label>
            <input
              id="cic-principal"
              type="number"
              min={0}
              step="any"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="10000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cic-rate" className={labelCls}>
              Annual interest rate (%)
            </label>
            <input
              id="cic-rate"
              type="number"
              step="any"
              value={ratePct}
              onChange={(e) => setRatePct(e.target.value)}
              placeholder="5"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cic-frequency" className={labelCls}>
              Compound frequency
            </label>
            <select
              id="cic-frequency"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as Frequency)}
              className={inputCls}
            >
              <option value="12">Monthly</option>
              <option value="4">Quarterly</option>
              <option value="1">Yearly</option>
            </select>
          </div>
          <div>
            <label htmlFor="cic-years" className={labelCls}>
              Time period (years)
            </label>
            <input
              id="cic-years"
              type="number"
              min={0}
              step="any"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="10"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Results</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className="mb-1 text-xs text-gray-500">Final amount</p>
            <p className={resultCls}>{valid && finalAmount !== null ? fmt(finalAmount) : "-"}</p>
          </div>
          <div>
            <p className="mb-1 text-xs text-gray-500">Total interest earned</p>
            <p className={resultCls}>{valid && totalInterest !== null ? fmt(totalInterest) : "-"}</p>
          </div>
          <div>
            <p className="mb-1 text-xs text-gray-500">Effective annual rate</p>
            <p className={resultCls}>
              {valid && earPct !== null
                ? `${earPct.toLocaleString(undefined, { maximumFractionDigits: 4 })}%`
                : "-"}
            </p>
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Yearly breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left text-gray-600">
                <th className="py-2 pr-4 font-medium">Year</th>
                <th className="py-2 pr-4 font-medium">End balance</th>
                <th className="py-2 font-medium">Interest (period)</th>
              </tr>
            </thead>
            <tbody>
              {valid && rows.length > 0 ? (
                rows.map((row) => (
                  <tr key={row.year} className="border-b border-gray-100 font-mono text-gray-800">
                    <td className="py-2 pr-4">{row.year}</td>
                    <td className="py-2 pr-4">{fmt(row.balance)}</td>
                    <td className="py-2">{fmt(row.interest)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-4 text-center text-gray-500">
                    Enter valid values to see the breakdown.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
