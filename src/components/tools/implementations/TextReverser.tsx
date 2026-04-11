"use client";

import { useState } from "react";

export default function TextReverser() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"chars" | "words" | "lines">("chars");
  const [copied, setCopied] = useState(false);

  function reverse() {
    switch (mode) {
      case "chars":
        return [...input].reverse().join("");
      case "words":
        return input.split(/\s+/).reverse().join(" ");
      case "lines":
        return input.split("\n").reverse().join("\n");
    }
  }

  const result = reverse();

  const modes = [
    { value: "chars" as const, label: "Characters" },
    { value: "words" as const, label: "Words" },
    { value: "lines" as const, label: "Lines" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {modes.map((m) => (
          <button
            key={m.value}
            onClick={() => setMode(m.value)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === m.value
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste text to reverse..."
        className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
        rows={4}
      />
      {input && (
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-sm font-medium text-gray-700">Result</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(result);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="rounded-lg bg-gray-50 p-4 font-mono text-sm break-all whitespace-pre-wrap">
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
