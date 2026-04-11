"use client";

import { useState } from "react";

const units = [
  { key: "b", label: "Bytes (B)", factor: 1 },
  { key: "kb", label: "Kilobytes (KB)", factor: 1024 },
  { key: "mb", label: "Megabytes (MB)", factor: 1024 ** 2 },
  { key: "gb", label: "Gigabytes (GB)", factor: 1024 ** 3 },
  { key: "tb", label: "Terabytes (TB)", factor: 1024 ** 4 },
  { key: "pb", label: "Petabytes (PB)", factor: 1024 ** 5 },
  { key: "kib", label: "Kibibytes (KiB)", factor: 1024 },
  { key: "mib", label: "Mebibytes (MiB)", factor: 1024 ** 2 },
];

export default function DataStorageConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("gb");

  const num = parseFloat(value) || 0;
  const fromFactor = units.find((u) => u.key === from)!.factor;
  const bytes = num * fromFactor;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1">
          <label htmlFor="data-storage-value" className="mb-1 block text-sm font-medium text-gray-700">Value</label>
          <input
            id="data-storage-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 font-mono text-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="data-storage-from-unit" className="mb-1 block text-sm font-medium text-gray-700">From</label>
          <select
            id="data-storage-from-unit"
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
              {(bytes / u.factor).toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </div>
            <div className="text-xs text-gray-500">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
