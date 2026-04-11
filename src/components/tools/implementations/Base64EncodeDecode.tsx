"use client";

import { useState } from "react";

export default function Base64EncodeDecode() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function encode() {
    try {
      setOutput(btoa(unescape(encodeURIComponent(input))));
      setError("");
    } catch {
      setError("Failed to encode input.");
    }
  }

  function decode() {
    try {
      setOutput(decodeURIComponent(escape(atob(input))));
      setError("");
    } catch {
      setError("Invalid Base64 string.");
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="base64-input" className="mb-1 block text-sm font-medium text-gray-700">Input</label>
        <textarea
          id="base64-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to encode or Base64 to decode..."
          className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          rows={5}
        />
      </div>
      <div className="flex gap-2">
        <button onClick={encode} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Encode
        </button>
        <button onClick={decode} className="rounded-lg bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-200">
          Decode
        </button>
      </div>
      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {output && (
        <div>
          <div className="mb-1 flex justify-between">
            <label className="text-sm font-medium text-gray-700">Output</label>
            <button
              onClick={() => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              className="text-xs text-indigo-600 hover:text-indigo-800"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="max-h-64 overflow-auto rounded-lg bg-gray-50 p-4 font-mono text-sm break-all whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}
