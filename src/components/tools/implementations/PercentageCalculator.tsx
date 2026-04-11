"use client";

import { useState } from "react";

export default function PercentageCalculator() {
  const [a1, setA1] = useState("");
  const [b1, setB1] = useState("");
  const [a2, setA2] = useState("");
  const [b2, setB2] = useState("");
  const [a3, setA3] = useState("");
  const [b3, setB3] = useState("");

  const r1 = a1 && b1 ? (parseFloat(a1) / 100) * parseFloat(b1) : null;
  const r2 = a2 && b2 ? (parseFloat(a2) / parseFloat(b2)) * 100 : null;
  const r3 = a3 && b3 ? ((parseFloat(b3) - parseFloat(a3)) / parseFloat(a3)) * 100 : null;

  const inputCls =
    "w-24 rounded-lg border border-gray-300 p-2 text-center text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none";
  const resultCls = "inline-block min-w-[4rem] rounded-lg bg-indigo-50 px-3 py-2 text-center font-mono text-sm font-bold text-indigo-700";

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">What is X% of Y?</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          What is
          <input value={a1} onChange={(e) => setA1(e.target.value)} placeholder="10" className={inputCls} type="number" />
          % of
          <input value={b1} onChange={(e) => setB1(e.target.value)} placeholder="200" className={inputCls} type="number" />
          = {r1 !== null && <span className={resultCls}>{Math.round(r1 * 1e6) / 1e6}</span>}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">X is what % of Y?</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <input value={a2} onChange={(e) => setA2(e.target.value)} placeholder="25" className={inputCls} type="number" />
          is what % of
          <input value={b2} onChange={(e) => setB2(e.target.value)} placeholder="200" className={inputCls} type="number" />
          = {r2 !== null && <span className={resultCls}>{Math.round(r2 * 1e4) / 1e4}%</span>}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Percentage change from X to Y</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          From
          <input value={a3} onChange={(e) => setA3(e.target.value)} placeholder="80" className={inputCls} type="number" />
          to
          <input value={b3} onChange={(e) => setB3(e.target.value)} placeholder="100" className={inputCls} type="number" />
          = {r3 !== null && (
            <span className={resultCls}>
              {r3 > 0 ? "+" : ""}{Math.round(r3 * 1e4) / 1e4}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
