"use client";

import { useState } from "react";

export default function RemoveDuplicateLines() {
  const [input, setInput] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [trimWhitespace, setTrimWhitespace] = useState(true);
  const [copied, setCopied] = useState(false);

  function process() {
    const lines = input.split("\n");
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const line of lines) {
      let key = trimWhitespace ? line.trim() : line;
      if (!caseSensitive) key = key.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(trimWhitespace ? line.trim() : line);
      }
    }
    return unique;
  }

  const result = process();
  const removed = input.split("\n").length - result.length;

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={"Line one\nLine two\nLine one\nLine three"}
        className="w-full rounded-lg border border-gray-300 p-4 font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
        rows={6}
      />
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="rounded border-gray-300 text-indigo-600"
          />
          Case sensitive
        </label>
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            checked={trimWhitespace}
            onChange={(e) => setTrimWhitespace(e.target.checked)}
            className="rounded border-gray-300 text-indigo-600"
          />
          Trim whitespace
        </label>
      </div>
      {input && (
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="text-sm text-gray-500">
              {result.length} unique lines ({removed} removed)
            </span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(result.join("\n"));
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="max-h-64 overflow-auto rounded-lg bg-gray-50 p-4 text-sm whitespace-pre-wrap">
            {result.join("\n")}
          </pre>
        </div>
      )}
    </div>
  );
}
