"use client";

import { useState } from "react";

const ones = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];

const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

const scales = ["", "thousand", "million", "billion", "trillion"];

function under1000(n: number): string {
  if (n === 0) return "";
  const parts: string[] = [];
  if (n >= 100) {
    parts.push(`${ones[Math.floor(n / 100)]} hundred`);
    n %= 100;
  }
  if (n >= 20) {
    const t = tens[Math.floor(n / 10)]!;
    parts.push(n % 10 ? `${t}-${ones[n % 10]!}` : t);
  } else if (n > 0) {
    parts.push(ones[n]!);
  }
  return parts.join(" ");
}

function integerStringToWords(raw: string): string {
  const s = raw.replace(/^0+/, "") || "0";
  if (s === "0") return "zero";
  let padded = s;
  while (padded.length % 3 !== 0) {
    padded = `0${padded}`;
  }
  const groups: number[] = [];
  for (let i = 0; i < padded.length; i += 3) {
    groups.push(parseInt(padded.slice(i, i + 3), 10));
  }
  const out: string[] = [];
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i]!;
    if (g === 0) continue;
    const scaleIdx = groups.length - 1 - i;
    const scale = scales[scaleIdx]!;
    const chunk = under1000(g);
    out.push(scale ? `${chunk} ${scale}` : chunk);
  }
  return out.join(" ");
}

function digitWord(ch: string): string {
  if (ch >= "0" && ch <= "9") return ones[parseInt(ch, 10)]!;
  return ch;
}

function numberToWords(input: string): { ok: true; words: string } | { ok: false; error: string } {
  const t = input.trim();
  if (t === "") return { ok: true, words: "" };
  if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(t)) {
    return { ok: false, error: "Enter a valid number (optional minus, digits, optional decimal part)." };
  }
  const neg = t[0] === "-";
  const body = neg ? t.slice(1) : t;
  const [intPartRaw, fracRaw] = body.split(".");
  const intKey = intPartRaw === "" ? "0" : intPartRaw;
  const intNorm = intKey.replace(/^0+/, "") || "0";
  if (intNorm.length > 15) {
    return { ok: false, error: "Integer part is too large (max about 999 trillion)." };
  }
  const intWords = integerStringToWords(intKey);
  let result = neg ? `negative ${intWords}` : intWords;
  if (fracRaw !== undefined && fracRaw.length > 0) {
    if (fracRaw.length > 24) {
      return { ok: false, error: "Decimal part is too long." };
    }
    if (!/^\d+$/.test(fracRaw)) {
      return { ok: false, error: "Decimal part must contain only digits." };
    }
    const fracDigits = fracRaw.split("").map((d) => digitWord(d)).join(" ");
    result = `${result} point ${fracDigits}`;
  }
  return { ok: true, words: result };
}

export default function NumberToWords() {
  const [value, setValue] = useState("1234");
  const parsed = numberToWords(value);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="ntw-input" className="mb-1 block text-sm font-medium text-foreground/70">
          Number
        </label>
        <input
          id="ntw-input"
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. 1234 or -42.5"
          className="w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      {parsed.ok ? (
        <div className="rounded-lg border border-border p-4">
          <h3 className="mb-2 text-sm font-semibold text-foreground/80">In words</h3>
          <p className="rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent">
            {parsed.words || "Type a number to see words here."}
          </p>
        </div>
      ) : (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {parsed.error}
        </p>
      )}
    </div>
  );
}
