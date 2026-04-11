"use client";

import { useState } from "react";

const units = [
  { key: "mg", label: "Milligrams (mg)", factor: 0.000001 },
  { key: "g", label: "Grams (g)", factor: 0.001 },
  { key: "kg", label: "Kilograms (kg)", factor: 1 },
  { key: "t", label: "Metric Tons (t)", factor: 1000 },
  { key: "oz", label: "Ounces (oz)", factor: 0.028349523125 },
  { key: "lb", label: "Pounds (lb)", factor: 0.45359237 },
  { key: "st", label: "Stones (st)", factor: 6.35029318 },
];

export default function WeightConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("kg");

  const num = parseFloat(value) || 0;
  const fromFactor = units.find((u) => u.key === from)!.factor;
  const kg = num * fromFactor;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1">
          <label htmlFor="weight-value" className="mb-1 block text-sm font-medium text-gray-700">Value</label>
          <input
            id="weight-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 font-mono text-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="weight-from-unit" className="mb-1 block text-sm font-medium text-gray-700">From</label>
          <select
            id="weight-from-unit"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="rounded-lg border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            {units.map((u) => <option key={u.key} value={u.key}>{u.label}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {units.map((u) => (
          <div
            key={u.key}
            className={`rounded-lg p-3 text-center ${u.key === from ? "bg-indigo-50 ring-2 ring-indigo-200" : "bg-gray-50"}`}
          >
            <div className="text-lg font-bold text-gray-900">
              {(kg / u.factor).toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </div>
            <div className="text-xs text-gray-500">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
