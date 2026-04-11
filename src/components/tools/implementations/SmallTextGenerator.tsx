"use client";

import { useState } from "react";

const SUPER_MAP: Record<string, string> = {
  a: "ᵃ",
  b: "ᵇ",
  c: "ᶜ",
  d: "ᵈ",
  e: "ᵉ",
  f: "ᶠ",
  g: "ᵍ",
  h: "ʰ",
  i: "ⁱ",
  j: "ʲ",
  k: "ᵏ",
  l: "ˡ",
  m: "ᵐ",
  n: "ⁿ",
  o: "ᵒ",
  p: "ᵖ",
  q: "ᵠ",
  r: "ʳ",
  s: "ˢ",
  t: "ᵗ",
  u: "ᵘ",
  v: "ᵛ",
  w: "ʷ",
  x: "ˣ",
  y: "ʸ",
  z: "ᶻ",
  A: "ᴬ",
  B: "ᴮ",
  D: "ᴰ",
  E: "ᴱ",
  G: "ᴳ",
  H: "ᴴ",
  I: "ᴵ",
  J: "ᴶ",
  K: "ᴷ",
  L: "ᴸ",
  M: "ᴹ",
  N: "ᴺ",
  O: "ᴼ",
  P: "ᴾ",
  R: "ᴿ",
  T: "ᵀ",
  U: "ᵁ",
  V: "ⱽ",
  W: "ᵂ",
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "+": "⁺",
  "-": "⁻",
  "=": "⁼",
  "(": "⁽",
  ")": "⁾",
};

const SUB_MAP: Record<string, string> = {
  a: "ₐ",
  e: "ₑ",
  h: "ₕ",
  i: "ᵢ",
  j: "ⱼ",
  k: "ₖ",
  l: "ₗ",
  m: "ₘ",
  n: "ₙ",
  o: "ₒ",
  p: "ₚ",
  r: "ᵣ",
  s: "ₛ",
  t: "ₜ",
  u: "ᵤ",
  v: "ᵥ",
  x: "ₓ",
  "0": "₀",
  "1": "₁",
  "2": "₂",
  "3": "₃",
  "4": "₄",
  "5": "₅",
  "6": "₆",
  "7": "₇",
  "8": "₈",
  "9": "₉",
  "+": "₊",
  "-": "₋",
  "=": "₌",
  "(": "₍",
  ")": "₎",
};

function buildSmall(
  text: string,
  map: Record<string, string>,
): { out: string; missing: string[] } {
  const missingSet = new Set<string>();
  let out = "";
  for (const ch of text) {
    const rep = map[ch];
    if (rep !== undefined) {
      out += rep;
    } else {
      out += ch;
      if (ch !== " " && ch !== "\n" && ch !== "\t" && !missingSet.has(ch)) {
        missingSet.add(ch);
      }
    }
  }
  return { out, missing: [...missingSet] };
}

export default function SmallTextGenerator() {
  const [text, setText] = useState("hello Toolvia 2026");
  const [copied, setCopied] = useState<null | "super" | "sub">(null);

  const superResult = buildSmall(text, SUPER_MAP);
  const subResult = buildSmall(text, SUB_MAP);

  async function copyVariant(kind: "super" | "sub", value: string) {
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
        <label htmlFor="stg-input" className="mb-1 block text-sm font-medium text-foreground/70">
          Input
        </label>
        <textarea
          id="stg-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <p className="text-xs text-foreground/60">
        Superscript and subscript use Unicode modifier letters where they exist. Letters without a dedicated code stay
        unchanged and are listed below.
      </p>
      <div className="rounded-lg border border-border p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground/80">Superscript</h3>
          <button
            type="button"
            onClick={() => copyVariant("super", superResult.out)}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            {copied === "super" ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="mb-2 rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent break-all">
          {superResult.out || "…"}
        </p>
        {superResult.missing.length > 0 ? (
          <p className="text-xs text-foreground/60">
            No small superscript for:{" "}
            <span className="font-mono text-foreground/80">{superResult.missing.join(", ")}</span>
          </p>
        ) : null}
      </div>
      <div className="rounded-lg border border-border p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground/80">Subscript</h3>
          <button
            type="button"
            onClick={() => copyVariant("sub", subResult.out)}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
          >
            {copied === "sub" ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="mb-2 rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent break-all">
          {subResult.out || "…"}
        </p>
        {subResult.missing.length > 0 ? (
          <p className="text-xs text-foreground/60">
            No Unicode subscript for:{" "}
            <span className="font-mono text-foreground/80">{subResult.missing.join(", ")}</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
