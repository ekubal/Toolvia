"use client";

import { useState } from "react";

const COMBINE_STRIKE = "\u0336";
const COMBINE_UNDER = "\u0332";
const COMBINE_SLASH = "\u0338";

function combineEachChar(text: string, mark: string): string {
  return [...text]
    .map((ch) => {
      if (ch === "\n" || ch === "\r") return ch;
      return ch + mark;
    })
    .join("");
}

export default function StrikethroughText() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState<null | "strike" | "under" | "slash">(null);

  const strike = combineEachChar(text, COMBINE_STRIKE);
  const under = combineEachChar(text, COMBINE_UNDER);
  const slash = combineEachChar(text, COMBINE_SLASH);

  async function copyVariant(kind: "strike" | "under" | "slash", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="st-input" className="mb-1 block text-sm font-medium text-foreground/70">
          Input
        </label>
        <textarea
          id="st-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <p className="text-xs text-foreground/60">
        Uses Unicode combining characters after each glyph. Rendering may differ by font and platform.
      </p>
      <div className="space-y-4">
        <div className="rounded-lg border border-border p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground/80">Strikethrough (U+0336)</h3>
            <button
              type="button"
              onClick={() => copyVariant("strike", strike)}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              {copied === "strike" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent break-all">{strike || "…"}</p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground/80">Underline (U+0332)</h3>
            <button
              type="button"
              onClick={() => copyVariant("under", under)}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              {copied === "under" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent break-all">{under || "…"}</p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground/80">Slash overlay (U+0338)</h3>
            <button
              type="button"
              onClick={() => copyVariant("slash", slash)}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              {copied === "slash" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent break-all">{slash || "…"}</p>
        </div>
      </div>
    </div>
  );
}
