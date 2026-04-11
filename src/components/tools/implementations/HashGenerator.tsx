"use client";

import { useState } from "react";

async function hash(text: string, algo: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const buffer = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const algorithms = [
  { label: "SHA-1", algo: "SHA-1" },
  { label: "SHA-256", algo: "SHA-256" },
  { label: "SHA-384", algo: "SHA-384" },
  { label: "SHA-512", algo: "SHA-512" },
];

export default function HashGenerator() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);

  async function generate() {
    const entries: Record<string, string> = {};
    for (const { label, algo } of algorithms) {
      entries[label] = await hash(input, algo);
    }
    setResults(entries);
  }

  function copy(label: string, value: string) {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="hash-input" className="mb-1 block text-sm font-medium text-gray-700">Input Text</label>
        <textarea
          id="hash-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          rows={4}
        />
      </div>
      <button
        onClick={generate}
        className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Generate Hashes
      </button>
      {Object.keys(results).length > 0 && (
        <div className="space-y-3">
          {algorithms.map(({ label }) => (
            <div key={label} className="rounded-lg border border-gray-200 p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500">{label}</span>
                <button
                  onClick={() => copy(label, results[label])}
                  className="text-xs text-indigo-600 hover:text-indigo-800"
                >
                  {copied === label ? "Copied!" : "Copy"}
                </button>
              </div>
              <code className="block break-all text-sm text-gray-800">{results[label]}</code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
