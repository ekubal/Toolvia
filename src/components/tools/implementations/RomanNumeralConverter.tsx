"use client";

import { useState } from "react";
import type { IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  ModeTabs,
  NumberField,
  ResultPanel,
  chipCls,
  fieldCls,
  fieldLabelCls,
  type CalcResult,
} from "@/components/tools/calculator-ui";

type Mode = "toRoman" | "toDecimal";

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

const modes: {
  id: Mode;
  label: string;
  icon: IconName;
  title: string;
  hint: string;
}[] = [
  {
    id: "toRoman",
    label: "Decimal → Roman",
    icon: "listOrdered",
    title: "Convert a number to Roman numerals",
    hint: "Whole numbers from 1 to 3999.",
  },
  {
    id: "toDecimal",
    label: "Roman → Decimal",
    icon: "landmark",
    title: "Convert Roman numerals to a number",
    hint: "Standard forms using I, V, X, L, C, D and M.",
  },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  { icon: "landmark", title: "I, V, X", formula: "I = 1 · V = 5 · X = 10", example: "VIII is 5 + 1 + 1 + 1 = 8." },
  { icon: "landmark", title: "L, C, D, M", formula: "L = 50 · C = 100 · D = 500 · M = 1000", example: "MD is 1000 + 500 = 1500." },
  { icon: "arrowRightLeft", title: "Subtractive pairs", formula: "IV IX XL XC CD CM", example: "IV is 5 − 1 = 4; XC is 100 − 10 = 90; CM is 1000 − 100 = 900." },
  {
    icon: "listOrdered",
    title: "Greedy conversion",
    formula: "take the largest symbol ≤ remainder",
    example: "1994 → M (1000) + CM (900) + XC (90) + IV (4) = MCMXCIV.",
  },
];

const romanSamples = ["IV", "XIV", "XLII", "XCIX", "MCMXCIX"];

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

function breakdownSteps(n: number): { text: string; math: string }[] {
  const steps: { text: string; math: string }[] = [];
  let rest = n;
  for (const [v, sym] of DECIMAL_TABLE) {
    let count = 0;
    while (rest >= v) {
      rest -= v;
      count++;
    }
    if (count > 0) {
      steps.push({
        text: count === 1 ? `Use ${sym}` : `Use ${sym} × ${count}`,
        math: `${v * count} → ${sym.repeat(count)} (remainder ${rest})`,
      });
    }
  }
  return steps;
}

function computeToRoman(raw: string): CalcResult | null {
  if (raw.trim() === "") return null;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n) || Number.isNaN(n)) return { error: "Enter a valid whole number." };
  if (n < 1 || n > 3999) return { error: "Enter a whole number between 1 and 3999." };
  const roman = decimalToRoman(n);
  return {
    label: `${n} in Roman numerals`,
    value: roman,
    copyValue: roman,
    rows: [
      { label: "Decimal", value: String(n) },
      { label: "Length", value: `${roman.length} symbols` },
    ],
    steps: breakdownSteps(n),
  };
}

function computeToDecimal(raw: string): CalcResult | null {
  const s = raw.trim().toUpperCase();
  if (s === "") return null;
  if (!ROMAN_VALID.test(s)) return { error: "That is not a valid Roman numeral." };
  const value = romanToDecimal(s);
  return {
    label: `${s} as a decimal`,
    value: String(value),
    copyValue: String(value),
    rows: [
      { label: "Roman", value: s },
      { label: "Check", value: decimalToRoman(value) === s ? "Canonical form" : `Canonical: ${decimalToRoman(value)}` },
    ],
    steps: [
      { text: "Read left to right", math: "Add a symbol; subtract when a smaller value precedes a larger one" },
      { text: "Total", math: `${s} = ${value}` },
    ],
  };
}

export default function RomanNumeralConverter() {
  const [mode, setMode] = useState<Mode>("toRoman");
  const [decimalInput, setDecimalInput] = useState("2024");
  const [romanInput, setRomanInput] = useState("MMXXIV");

  const cfg = modes.find((m) => m.id === mode)!;
  const result = mode === "toRoman" ? computeToRoman(decimalInput) : computeToDecimal(romanInput);

  const swap = () => {
    if (mode === "toRoman") {
      const computed = computeToRoman(decimalInput);
      if (computed && !("error" in computed)) {
        setRomanInput(computed.value);
        setMode("toDecimal");
      } else {
        setMode("toDecimal");
      }
    } else {
      const computed = computeToDecimal(romanInput);
      if (computed && !("error" in computed)) {
        setDecimalInput(computed.value);
        setMode("toRoman");
      } else {
        setMode("toRoman");
      }
    }
  };

  return (
    <div>
      <ModeTabs
        label="Conversion direction"
        modes={modes}
        active={mode}
        onChange={setMode}
      />

      <CalcPanel
        tabId={mode}
        icon={cfg.icon}
        title={cfg.title}
        hint={cfg.hint}
        actions={
          <>
            <IconButton icon="swap" label="Swap direction" onClick={swap} />
            <IconButton
              icon="eraser"
              label="Clear values"
              onClick={() => {
                setDecimalInput("");
                setRomanInput("");
              }}
            />
          </>
        }
        result={
          <ResultPanel
            result={result}
            emptyText={
              mode === "toRoman"
                ? "Enter a number from 1 to 3999 to see the Roman numeral."
                : "Enter a Roman numeral to see the decimal value."
            }
          />
        }
      >
        {mode === "toRoman" ? (
          <NumberField
            id="roman-decimal-input"
            label="Number (1–3999)"
            value={decimalInput}
            onChange={setDecimalInput}
            placeholder="2024"
            chips={[4, 9, 44, 1999, 3999].map((n) => ({ label: String(n), value: String(n) }))}
          />
        ) : (
          <div>
            <label htmlFor="roman-text-input" className={fieldLabelCls}>
              Roman numeral
            </label>
            <input
              id="roman-text-input"
              type="text"
              value={romanInput}
              onChange={(e) => setRomanInput(e.target.value.toUpperCase())}
              placeholder="e.g. MMXXIV"
              autoCapitalize="characters"
              spellCheck={false}
              className={`${fieldCls} font-mono text-base tracking-wide`}
            />
            <div className="mt-4">
              <p className={fieldLabelCls}>Try a sample</p>
              <div className="flex flex-wrap gap-2">
                {romanSamples.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={romanInput === s}
                    onClick={() => setRomanInput(s)}
                    className={chipCls(romanInput === s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </CalcPanel>

      <FormulaCards id="roman-reference" title="Roman numeral reference" icon="landmark" items={formulas} />
    </div>
  );
}
