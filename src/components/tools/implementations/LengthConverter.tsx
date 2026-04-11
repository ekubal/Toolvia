"use client";

import { useState } from "react";

const units = [
  { key: "mm", label: "Millimeters (mm)", factor: 0.001 },
  { key: "cm", label: "Centimeters (cm)", factor: 0.01 },
  { key: "m", label: "Meters (m)", factor: 1 },
  { key: "km", label: "Kilometers (km)", factor: 1000 },
  { key: "in", label: "Inches (in)", factor: 0.0254 },
  { key: "ft", label: "Feet (ft)", factor: 0.3048 },
  { key: "yd", label: "Yards (yd)", factor: 0.9144 },
  { key: "mi", label: "Miles (mi)", factor: 1609.344 },
];

export default function LengthConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("m");

  const num = parseFloat(value) || 0;
  const fromFactor = units.find((u) => u.key === from)!.factor;
  const meters = num * fromFactor;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1">
          <label htmlFor="length-value" className="mb-1 block text-sm font-medium text-gray-700">Value</label>
          <input
            id="length-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 font-mono text-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="length-from-unit" className="mb-1 block text-sm font-medium text-gray-700">From</label>
          <select
            id="length-from-unit"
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
              {(meters / u.factor).toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </div>
            <div className="text-xs text-gray-500">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
