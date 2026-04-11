"use client";

import { useState } from "react";

function slugify(text: string, separator: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, separator)
    .replace(new RegExp(`^${separator.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}|${separator.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}$`, "g"), "");
}

export default function SlugGenerator() {
  const [input, setInput] = useState("");
  const [separator, setSeparator] = useState("-");
  const [copied, setCopied] = useState(false);

  const slug = slugify(input, separator);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="slug-input" className="mb-1 block text-sm font-medium text-gray-700">Input Text</label>
        <textarea
          id="slug-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="My Blog Post Title! (2024)"
          className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          rows={3}
        />
      </div>
      <div className="flex items-end gap-4">
        <div>
          <label htmlFor="slug-separator" className="mb-1 block text-sm font-medium text-gray-700">Separator</label>
          <select
            id="slug-separator"
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
            className="rounded-lg border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            <option value="-">Hyphen (-)</option>
            <option value="_">Underscore (_)</option>
          </select>
        </div>
      </div>
      {input && (
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-sm font-medium text-gray-700">Generated Slug</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(slug);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="rounded-lg bg-gray-50 p-4 font-mono text-sm text-indigo-700">
            {slug}
          </div>
          <p className="mt-2 text-xs text-gray-400">{slug.length} characters</p>
        </div>
      )}
    </div>
  );
}
