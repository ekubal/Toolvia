"use client";

import { useMemo, useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";

const labelCls = "mb-1 block text-sm font-medium text-foreground";

const resultCls =
  "rounded-lg bg-accent-light px-3 py-2 font-mono text-sm font-bold text-accent";

const ROMAN_VALID = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

const DECIMAL_TABLE: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const REFERENCE_ROWS = [
  { symbol: "I", value: 1 },
  { symbol: "V", value: 5 },
  { symbol: "X", value: 10 },
  { symbol: "L", value: 50 },
  { symbol: "C", value: 100 },
  { symbol: "D", value: 500 },
  { symbol: "M", value: 1000 },
];

function decimalToRoman(n: number): string {
  let rest = n;
  let out = "";
  for (const [v, sym] of DECIMAL_TABLE) {
    while (rest >= v) {
      out += sym;
      rest -= v;
    }
  }
  return out;
}

function romanToDecimal(roman: string): number {
  const map: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const cur = map[roman[i]!]!;
    const nxt = map[roman[i + 1]!] ?? 0;
    total += cur < nxt ? -cur : cur;
  }
  return total;
}

export default function RomanNumeralConverter() {
  const [decimalInput, setDecimalInput] = useState("");
  const [romanInput, setRomanInput] = useState("");

  const decimalParsed = useMemo(() => {
    if (decimalInput.trim() === "") return null;
    const n = Number.parseInt(decimalInput, 10);
    if (!Number.isFinite(n) || Number.isNaN(n)) return { kind: "nan" as const };
    if (n < 1 || n > 3999) return { kind: "range" as const, n };
    return { kind: "ok" as const, n };
  }, [decimalInput]);

  const romanParsed = useMemo(() => {
    const s = romanInput.trim();
    if (s === "") return { kind: "empty" as const };
    if (!ROMAN_VALID.test(s)) return { kind: "invalid" as const };
    return { kind: "ok" as const, value: romanToDecimal(s) };
  }, [romanInput]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Decimal to Roman</h3>
        <div>
          <label htmlFor="roman-decimal-input" className={labelCls}>
            Number (1–3999)
          </label>
          <input
            id="roman-decimal-input"
            type="number"
            min={1}
            max={3999}
            inputMode="numeric"
            value={decimalInput}
            onChange={(e) => setDecimalInput(e.target.value)}
            className={inputCls}
            placeholder="e.g. 2024"
          />
        </div>
        {decimalParsed?.kind === "range" && (
          <p className="mt-2 text-sm font-medium text-foreground" role="alert">
            Enter a whole number between 1 and 3999.
          </p>
        )}
        {decimalParsed?.kind === "nan" && (
          <p className="mt-2 text-sm font-medium text-foreground" role="alert">
            Enter a valid whole number.
          </p>
        )}
        {decimalParsed?.kind === "ok" && (
          <div className="mt-3">
            <p className="mb-1 text-xs font-medium text-muted-foreground">Roman numeral</p>
            <div className={resultCls}>{decimalToRoman(decimalParsed.n)}</div>
          </div>
        )}
      </section>

      <section className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Roman to Decimal</h3>
        <div>
          <label htmlFor="roman-text-input" className={labelCls}>
            Roman numeral
          </label>
          <input
            id="roman-text-input"
            type="text"
            value={romanInput}
            onChange={(e) => setRomanInput(e.target.value.toUpperCase())}
            className={inputCls}
            placeholder="e.g. MMXXIV"
            autoCapitalize="characters"
          />
        </div>
        {romanParsed.kind === "invalid" && (
          <p className="mt-2 text-sm font-medium text-foreground" role="alert">
            That is not a valid Roman numeral.
          </p>
        )}
        {romanParsed.kind === "ok" && (
          <div className="mt-3">
            <p className="mb-1 text-xs font-medium text-muted-foreground">Decimal</p>
            <div className={resultCls}>{romanParsed.value}</div>
          </div>
        )}
      </section>

      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Symbol values</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {REFERENCE_ROWS.map((row) => (
            <div
              key={row.symbol}
              className="flex items-center justify-between gap-2 rounded-md border border-border bg-muted px-3 py-2"
            >
              <span className="font-mono text-sm font-bold text-accent">{row.symbol}</span>
              <span className="text-sm text-muted-foreground">=</span>
              <span className="font-mono text-sm font-semibold text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
