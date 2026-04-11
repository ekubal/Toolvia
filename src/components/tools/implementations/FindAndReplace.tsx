"use client";

import { useState } from "react";

export default function FindAndReplace() {
  const [input, setInput] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [useRegex, setUseRegex] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  function process(): { result: string; count: number } {
    if (!find) return { result: input, count: 0 };
    try {
      setError("");
      const flags = "g" + (caseSensitive ? "" : "i");
      const pattern = useRegex ? new RegExp(find, flags) : new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);
      const matches = input.match(pattern);
      const count = matches ? matches.length : 0;
      return { result: input.replace(pattern, replace), count };
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid regex");
      return { result: input, count: 0 };
    }
  }

  const { result, count } = process();

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your text here..."
        className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
        rows={6}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="find-replace-find" className="mb-1 block text-sm font-medium text-gray-700">Find</label>
          <input
            id="find-replace-find"
            value={find}
            onChange={(e) => setFind(e.target.value)}
            placeholder="Search text or regex..."
            className="w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="find-replace-replace" className="mb-1 block text-sm font-medium text-gray-700">Replace with</label>
          <input
            id="find-replace-replace"
            value={replace}
            onChange={(e) => setReplace(e.target.value)}
            placeholder="Replacement text..."
            className="w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            checked={useRegex}
            onChange={(e) => setUseRegex(e.target.checked)}
            className="rounded border-gray-300 text-indigo-600"
          />
          Use regex
        </label>
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="rounded border-gray-300 text-indigo-600"
          />
          Case sensitive
        </label>
        {find && <span className="text-gray-500">{count} match{count !== 1 ? "es" : ""}</span>}
      </div>
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}
      {input && find && (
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
          <pre className="max-h-64 overflow-auto rounded-lg bg-gray-50 p-4 text-sm whitespace-pre-wrap">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}
