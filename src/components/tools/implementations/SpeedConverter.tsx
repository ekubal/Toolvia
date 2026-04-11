"use client";

import { useState } from "react";

const units = [
  { key: "ms", label: "Meters/sec (m/s)", factor: 1 },
  { key: "kmh", label: "Km/hour (km/h)", factor: 1 / 3.6 },
  { key: "mph", label: "Miles/hour (mph)", factor: 0.44704 },
  { key: "kn", label: "Knots (kn)", factor: 0.514444 },
  { key: "fts", label: "Feet/sec (ft/s)", factor: 0.3048 },
  { key: "mach", label: "Mach", factor: 343 },
];

export default function SpeedConverter() {
  const [value, setValue] = useState("100");
  const [from, setFrom] = useState("kmh");

  const num = parseFloat(value) || 0;
  const fromFactor = units.find((u) => u.key === from)!.factor;
  const ms = num * fromFactor;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1">
          <label htmlFor="speed-value" className="mb-1 block text-sm font-medium text-gray-700">Value</label>
          <input
            id="speed-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 font-mono text-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="speed-from-unit" className="mb-1 block text-sm font-medium text-gray-700">From</label>
          <select
            id="speed-from-unit"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="rounded-lg border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            {units.map((u) => <option key={u.key} value={u.key}>{u.label}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {units.map((u) => (
          <div
            key={u.key}
            className={`rounded-lg p-3 text-center ${u.key === from ? "bg-indigo-50 ring-2 ring-indigo-200" : "bg-gray-50"}`}
          >
            <div className="text-lg font-bold text-gray-900">
              {(ms / u.factor).toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </div>
            <div className="text-xs text-gray-500">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
