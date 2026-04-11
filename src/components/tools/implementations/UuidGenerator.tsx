"use client";

import { useState } from "react";

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);
  const [copied, setCopied] = useState<number | "all" | null>(null);

  function generate() {
    const results: string[] = [];
    for (let i = 0; i < count; i++) {
      let uuid = crypto.randomUUID();
      if (noDashes) uuid = uuid.replace(/-/g, "");
      if (uppercase) uuid = uuid.toUpperCase();
      results.push(uuid);
    }
    setUuids(results);
  }

  function copy(text: string, index: number | "all") {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="uuid-count" className="mb-1 block text-sm font-medium text-gray-700">Count</label>
          <input
            id="uuid-count"
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
            className="w-24 rounded-lg border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="rounded border-gray-300 text-indigo-600" />
          Uppercase
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={noDashes} onChange={(e) => setNoDashes(e.target.checked)} className="rounded border-gray-300 text-indigo-600" />
          No dashes
        </label>
        <button onClick={generate} className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Generate
        </button>
      </div>

      {uuids.length > 0 && (
        <div>
          <div className="mb-1 flex justify-end">
            <button
              onClick={() => copy(uuids.join("\n"), "all")}
              className="text-xs text-indigo-600 hover:text-indigo-800"
            >
              {copied === "all" ? "Copied all!" : "Copy all"}
            </button>
          </div>
          <div className="space-y-1">
            {uuids.map((uuid, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded border border-gray-200 bg-gray-50 px-3 py-2"
              >
                <code className="text-sm text-gray-800">{uuid}</code>
                <button
                  onClick={() => copy(uuid, i)}
                  className="text-xs text-indigo-600 hover:text-indigo-800"
                >
                  {copied === i ? "Copied!" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
