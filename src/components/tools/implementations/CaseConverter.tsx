"use client";

import { useState } from "react";

const conversions = [
  { label: "UPPERCASE", fn: (s: string) => s.toUpperCase() },
  { label: "lowercase", fn: (s: string) => s.toLowerCase() },
  {
    label: "Title Case",
    fn: (s: string) =>
      s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()),
  },
  {
    label: "Sentence case",
    fn: (s: string) =>
      s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase()),
  },
  {
    label: "camelCase",
    fn: (s: string) => {
      const words = s.trim().split(/[\s_-]+/);
      return words
        .map((w, i) =>
          i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join("");
    },
  },
  {
    label: "snake_case",
    fn: (s: string) =>
      s.trim().replace(/[\s-]+/g, "_").replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase(),
  },
  {
    label: "kebab-case",
    fn: (s: string) =>
      s.trim().replace(/[\s_]+/g, "-").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(),
  },
  {
    label: "CONSTANT_CASE",
    fn: (s: string) =>
      s.trim().replace(/[\s-]+/g, "_").replace(/([a-z])([A-Z])/g, "$1_$2").toUpperCase(),
  },
];

export default function CaseConverter() {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  function copy(text: string, label: string) {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste your text here..."
        className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
        rows={4}
      />
      {input && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {conversions.map((c) => {
            const result = c.fn(input);
            return (
              <div key={c.label} className="rounded-lg border border-gray-200 p-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500">{c.label}</span>
                  <button
                    onClick={() => copy(result, c.label)}
                    className="text-xs text-indigo-600 hover:text-indigo-800"
                  >
                    {copied === c.label ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="break-all font-mono text-sm text-gray-800">{result}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
