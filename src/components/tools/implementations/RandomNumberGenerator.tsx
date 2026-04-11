"use client";

import { useState } from "react";

export default function RandomNumberGenerator() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [count, setCount] = useState("1");
  const [unique, setUnique] = useState(false);
  const [results, setResults] = useState<number[]>([]);

  function generate() {
    const lo = parseInt(min) || 0;
    const hi = parseInt(max) || 100;
    const n = Math.min(parseInt(count) || 1, unique ? hi - lo + 1 : 1000);

    if (unique) {
      const pool = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      setResults(pool.slice(0, n));
    } else {
      setResults(
        Array.from({ length: n }, () => Math.floor(Math.random() * (hi - lo + 1)) + lo)
      );
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="random-min" className="mb-1 block text-sm font-medium text-gray-700">Min</label>
          <input
            id="random-min"
            type="number"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            className="w-28 rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="random-max" className="mb-1 block text-sm font-medium text-gray-700">Max</label>
          <input
            id="random-max"
            type="number"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            className="w-28 rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="random-count" className="mb-1 block text-sm font-medium text-gray-700">Count</label>
          <input
            id="random-count"
            type="number"
            min={1}
            max={1000}
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="w-24 rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)} className="rounded border-gray-300 text-indigo-600" />
          Unique
        </label>
        <button onClick={generate} className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Generate
        </button>
      </div>

      {results.length > 0 && (
        <div className="rounded-lg bg-gray-50 p-4">
          {results.length === 1 ? (
            <div className="text-center text-5xl font-bold text-indigo-600">{results[0]}</div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {results.map((n, i) => (
                <span key={i} className="rounded-lg bg-white px-3 py-1.5 font-mono text-sm shadow-sm">
                  {n}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
