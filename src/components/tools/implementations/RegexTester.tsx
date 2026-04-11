"use client";

import { useState } from "react";

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("");
  const [error, setError] = useState("");

  function getMatches(): RegExpMatchArray[] {
    if (!pattern || !testString) return [];
    try {
      setError("");
      const regex = new RegExp(pattern, flags);
      const matches: RegExpMatchArray[] = [];
      let match: RegExpMatchArray | null;
      if (flags.includes("g")) {
        while ((match = regex.exec(testString)) !== null) {
          matches.push(match);
          if (!match[0]) regex.lastIndex++;
        }
      } else {
        match = regex.exec(testString);
        if (match) matches.push(match);
      }
      return matches;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid regex");
      return [];
    }
  }

  const matches = getMatches();

  const flagOptions = [
    { value: "g", label: "Global" },
    { value: "i", label: "Case insensitive" },
    { value: "m", label: "Multiline" },
    { value: "s", label: "Dotall" },
  ];

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="regex-pattern" className="mb-1 block text-sm font-medium text-gray-700">Regular Expression</label>
        <div className="flex items-center gap-1 rounded-lg border border-gray-300 bg-white p-2 font-mono text-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
          <span className="text-gray-400">/</span>
          <input
            id="regex-pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="[a-z]+"
            className="flex-1 bg-transparent focus:outline-none"
          />
          <span className="text-gray-400">/</span>
          <input
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            className="w-12 bg-transparent text-indigo-600 focus:outline-none"
            placeholder="gi"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {flagOptions.map((f) => (
          <label key={f.value} className="flex items-center gap-1.5 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={flags.includes(f.value)}
              onChange={(e) => {
                setFlags(e.target.checked ? flags + f.value : flags.replace(f.value, ""));
              }}
              className="rounded border-gray-300 text-indigo-600"
            />
            {f.label} ({f.value})
          </label>
        ))}
      </div>

      <div>
        <label htmlFor="regex-test-string" className="mb-1 block text-sm font-medium text-gray-700">Test String</label>
        <textarea
          id="regex-test-string"
          value={testString}
          onChange={(e) => setTestString(e.target.value)}
          placeholder="Enter test string..."
          className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          rows={5}
        />
      </div>

      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="rounded-lg bg-gray-50 p-4">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">
          Matches: {matches.length}
        </h3>
        {matches.length > 0 ? (
          <div className="space-y-2">
            {matches.slice(0, 50).map((m, i) => (
              <div key={i} className="flex gap-3 rounded border border-gray-200 bg-white p-2 text-sm">
                <span className="font-medium text-gray-400">#{i + 1}</span>
                <code className="text-indigo-700">{JSON.stringify(m[0])}</code>
                <span className="text-gray-400">index: {m.index}</span>
                {m.length > 1 && (
                  <span className="text-gray-500">
                    groups: {m.slice(1).map((g, j) => <code key={j} className="mx-0.5 rounded bg-gray-100 px-1">{JSON.stringify(g)}</code>)}
                  </span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">{pattern ? "No matches found" : "Enter a pattern to test"}</p>
        )}
      </div>
    </div>
  );
}
