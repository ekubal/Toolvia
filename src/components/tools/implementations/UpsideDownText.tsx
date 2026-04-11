"use client";

import { useState } from "react";

const FLIP: Record<string, string> = {
  a: "ɐ",
  b: "q",
  c: "ɔ",
  d: "p",
  e: "ǝ",
  f: "ɟ",
  g: "ƃ",
  h: "ɥ",
  i: "ᴉ",
  j: "ɾ",
  k: "ʞ",
  l: "l",
  m: "ɯ",
  n: "u",
  o: "o",
  p: "d",
  q: "b",
  r: "ɹ",
  s: "s",
  t: "ʇ",
  u: "n",
  v: "ʌ",
  w: "ʍ",
  x: "x",
  y: "ʎ",
  z: "z",
  A: "∀",
  B: "ᗺ",
  C: "Ɔ",
  D: "ᗡ",
  E: "Ǝ",
  F: "Ⅎ",
  G: "⅁",
  H: "H",
  I: "I",
  J: "ſ",
  K: "ʞ",
  L: "˥",
  M: "W",
  N: "N",
  O: "O",
  P: "Ԁ",
  Q: "Ὁ",
  R: "ᴚ",
  S: "S",
  T: "⊥",
  U: "∩",
  V: "Λ",
  W: "M",
  X: "X",
  Y: "⅄",
  Z: "Z",
  "0": "0",
  "1": "Ɩ",
  "2": "ᄅ",
  "3": "Ɛ",
  "4": "ㄣ",
  "5": "ϛ",
  "6": "9",
  "7": "ㄥ",
  "8": "8",
  "9": "6",
  ".": "˙",
  ",": "'",
  "'": ",",
  '"': "„",
  "!": "¡",
  "?": "¿",
  "&": "⅋",
  _: "‾",
  ";": "؛",
  ":": "∺",
  "(": ")",
  ")": "(",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{",
  "<": ">",
  ">": "<",
};

function flipText(input: string): string {
  const mapped = [...input]
    .map((ch) => FLIP[ch] ?? ch)
    .join("");
  return [...mapped].reverse().join("");
}

export default function UpsideDownText() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const flipped = flipText(text);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(flipped);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="ud-input" className="mb-1 block text-sm font-medium text-foreground/70">
          Input
        </label>
        <textarea
          id="ud-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <p className="text-xs text-foreground/60">
        Characters are mapped to upside-down Unicode forms, then the whole string is reversed so it reads correctly when
        flipped physically.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleCopy} className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90">
          {copied ? "Copied" : "Copy flipped text"}
        </button>
      </div>
      <div className="rounded-lg border border-border p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground/80">Upside down</h3>
        <p className="rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent break-all">{flipped || "…"}</p>
      </div>
    </div>
  );
}
