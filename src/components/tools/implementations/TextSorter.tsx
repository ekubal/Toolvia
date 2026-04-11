"use client";

import { useState } from "react";

type SortMode = "az" | "za" | "lenShort" | "lenLong" | "num" | "random";

function sortLines(
  text: string,
  mode: SortMode,
  caseInsensitive: boolean,
  removeEmpty: boolean,
): string {
  let lines = text.split("\n");
  if (removeEmpty) {
    lines = lines.filter((line) => line.trim().length > 0);
  }
  const key = (s: string) => (caseInsensitive ? s.toLowerCase() : s);
  const copy = [...lines];
  switch (mode) {
    case "az":
      copy.sort((a, b) => key(a).localeCompare(key(b)));
      break;
    case "za":
      copy.sort((a, b) => key(b).localeCompare(key(a)));
      break;
    case "lenShort":
      copy.sort((a, b) => a.length - b.length || key(a).localeCompare(key(b)));
      break;
    case "lenLong":
      copy.sort((a, b) => b.length - a.length || key(a).localeCompare(key(b)));
      break;
    case "num":
      copy.sort((a, b) => {
        const na = parseFloat(a.trim().replace(/^[^\d.-]+/, "")) || 0;
        const nb = parseFloat(b.trim().replace(/^[^\d.-]+/, "")) || 0;
        if (na !== nb) return na - nb;
        return key(a).localeCompare(key(b));
      });
      break;
    case "random":
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j]!, copy[i]!];
      }
      break;
  }
  return copy.join("\n");
}

export default function TextSorter() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<SortMode>("az");
  const [caseInsensitive, setCaseInsensitive] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(false);
  const sorted = sortLines(text, mode, caseInsensitive, removeEmpty);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="ts-text" className="mb-1 block text-sm font-medium text-foreground/70">
          Lines to sort
        </label>
        <textarea
          id="ts-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="One entry per line..."
          rows={10}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <div className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Options</h3>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex flex-col gap-1">
            <label htmlFor="ts-mode" className="text-sm font-medium text-foreground/70">
              Sort order
            </label>
            <select
              id="ts-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as SortMode)}
              className="rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            >
              <option value="az">Alphabetical A to Z</option>
              <option value="za">Alphabetical Z to A</option>
              <option value="lenShort">Length, short to long</option>
              <option value="lenLong">Length, long to short</option>
              <option value="num">Numerical (leading number in each line)</option>
              <option value="random">Random shuffle</option>
            </select>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={caseInsensitive}
              onChange={(e) => setCaseInsensitive(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent/20"
            />
            <span className="text-foreground/80">Case-insensitive sort</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={removeEmpty}
              onChange={(e) => setRemoveEmpty(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent/20"
            />
            <span className="text-foreground/80">Remove empty lines first</span>
          </label>
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground/80">Sorted output</h3>
        <textarea
          readOnly
          value={sorted}
          rows={10}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          aria-label="Sorted lines output"
        />
      </div>
    </div>
  );
}
