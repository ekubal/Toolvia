"use client";

import { useState } from "react";

type Unit = "C" | "F" | "K";

const unitLabels: Record<Unit, string> = {
  C: "Celsius (°C)",
  F: "Fahrenheit (°F)",
  K: "Kelvin (K)",
};

function convert(value: number, from: Unit): Record<Unit, number> {
  let c: number;
  switch (from) {
    case "C": c = value; break;
    case "F": c = (value - 32) * (5 / 9); break;
    case "K": c = value - 273.15; break;
  }
  return {
    C: Math.round(c * 100) / 100,
    F: Math.round((c * (9 / 5) + 32) * 100) / 100,
    K: Math.round((c + 273.15) * 100) / 100,
  };
}

const references = [
  { label: "Absolute zero", C: -273.15, F: -459.67, K: 0 },
  { label: "Water freezes", C: 0, F: 32, K: 273.15 },
  { label: "Room temperature", C: 20, F: 68, K: 293.15 },
  { label: "Body temperature", C: 37, F: 98.6, K: 310.15 },
  { label: "Water boils", C: 100, F: 212, K: 373.15 },
];

export default function TemperatureConverter() {
  const [value, setValue] = useState("0");
  const [from, setFrom] = useState<Unit>("C");

  const num = parseFloat(value) || 0;
  const results = convert(num, from);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1">
          <label htmlFor="temperature-value" className="mb-1 block text-sm font-medium text-gray-700">
            Temperature
          </label>
          <input
            id="temperature-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 text-lg font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="temperature-from-unit" className="mb-1 block text-sm font-medium text-gray-700">
            From
          </label>
          <select
            id="temperature-from-unit"
            value={from}
            onChange={(e) => setFrom(e.target.value as Unit)}
            className="rounded-lg border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            {(Object.entries(unitLabels) as [Unit, string][]).map(([u, label]) => (
              <option key={u} value={u}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {(Object.entries(results) as [Unit, number][]).map(([unit, val]) => (
          <div
            key={unit}
            className={`rounded-lg p-4 text-center ${
              unit === from ? "bg-indigo-50 ring-2 ring-indigo-200" : "bg-gray-50"
            }`}
          >
            <div className="text-2xl font-bold text-gray-900">{val}</div>
            <div className="text-sm text-gray-500">{unitLabels[unit]}</div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Reference Points</h3>
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left font-medium text-gray-600">Reference</th>
                <th className="px-3 py-2 text-right font-medium text-gray-600">°C</th>
                <th className="px-3 py-2 text-right font-medium text-gray-600">°F</th>
                <th className="px-3 py-2 text-right font-medium text-gray-600">K</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {references.map((ref) => (
                <tr key={ref.label}>
                  <td className="px-3 py-2 text-gray-700">{ref.label}</td>
                  <td className="px-3 py-2 text-right font-mono text-gray-600">{ref.C}</td>
                  <td className="px-3 py-2 text-right font-mono text-gray-600">{ref.F}</td>
                  <td className="px-3 py-2 text-right font-mono text-gray-600">{ref.K}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
