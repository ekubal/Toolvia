"use client";

import { useState } from "react";

type SepPreset = "newline" | "space" | "comma" | "custom";

function separatorValue(preset: SepPreset, custom: string): string {
  switch (preset) {
    case "newline":
      return "\n";
    case "space":
      return " ";
    case "comma":
      return ",";
    case "custom":
      return custom;
  }
}

export default function TextRepeater() {
  const [input, setInput] = useState("");
  const [count, setCount] = useState(3);
  const [preset, setPreset] = useState<SepPreset>("newline");
  const [customSep, setCustomSep] = useState(" | ");
  const [copied, setCopied] = useState(false);

  const sep = separatorValue(preset, customSep);
  const safeCount = Math.max(0, Math.min(10_000, Math.floor(Number.isFinite(count) ? count : 0)));
  const parts = Array.from({ length: safeCount }, () => input);
  const output = parts.join(sep);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="tr-text" className="mb-1 block text-sm font-medium text-foreground/70">
          Text to repeat
        </label>
        <textarea
          id="tr-text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="tr-count" className="mb-1 block text-sm font-medium text-foreground/70">
            Repetitions (0 to 10000)
          </label>
          <input
            id="tr-count"
            type="number"
            min={0}
            max={10000}
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value, 10) || 0)}
            className="w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tr-sep" className="mb-1 block text-sm font-medium text-foreground/70">
            Separator
          </label>
          <select
            id="tr-sep"
            value={preset}
            onChange={(e) => setPreset(e.target.value as SepPreset)}
            className="w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          >
            <option value="newline">Newline</option>
            <option value="space">Space</option>
            <option value="comma">Comma</option>
            <option value="custom">Custom</option>
          </select>
        </div>
      </div>
      {preset === "custom" ? (
        <div>
          <label htmlFor="tr-custom" className="mb-1 block text-sm font-medium text-foreground/70">
            Custom separator
          </label>
          <input
            id="tr-custom"
            value={customSep}
            onChange={(e) => setCustomSep(e.target.value)}
            className="w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleCopy} className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90">
          {copied ? "Copied" : "Copy output"}
        </button>
        <span className="text-sm text-foreground/70">
          Output length:{" "}
          <span className="rounded-lg bg-accent/10 px-2 py-1 font-mono font-bold text-accent">{output.length}</span>{" "}
          characters
        </span>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground/80">Output</h3>
        <textarea
          readOnly
          value={output}
          rows={12}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          aria-label="Repeated text output"
        />
      </div>
    </div>
  );
}
