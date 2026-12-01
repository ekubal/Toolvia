"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  NumberField,
  chipCls,
  fieldLabelCls,
} from "@/components/tools/calculator-ui";

type Unit = { key: string; label: string; short: string; factor: number; icon: IconName };

/** factor = meters per second per 1 unit */
const units: Unit[] = [
  { key: "ms", label: "Meters per second", short: "m/s", factor: 1, icon: "gauge" },
  { key: "kmh", label: "Kilometers per hour", short: "km/h", factor: 1 / 3.6, icon: "route" },
  { key: "mph", label: "Miles per hour", short: "mph", factor: 0.44704, icon: "wind" },
  { key: "kn", label: "Knots", short: "kn", factor: 0.514444, icon: "wind" },
  { key: "fts", label: "Feet per second", short: "ft/s", factor: 0.3048, icon: "gauge" },
  { key: "mach", label: "Mach (approx. sea level)", short: "Mach", factor: 343, icon: "plane" },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "route",
    title: "km/h ↔ m/s",
    formula: "m/s = km/h ÷ 3.6",
    example: "100 km/h is 100 ÷ 3.6 ≈ 27.78 m/s.",
  },
  {
    icon: "wind",
    title: "mph ↔ km/h",
    formula: "km/h = mph × 1.60934",
    example: "60 mph is about 96.56 km/h.",
  },
  {
    icon: "plane",
    title: "Mach number",
    formula: "1 Mach ≈ 343 m/s (sea level, 20°C)",
    example: "Mach 0.85 is roughly 291.6 m/s or 1,050 km/h. Real speed of sound varies with altitude.",
  },
  {
    icon: "info",
    title: "Knots",
    formula: "1 kn = 1 nautical mile per hour ≈ 1.852 km/h",
    example: "Used in aviation and maritime navigation.",
  },
];

const valueChips = [
  { label: "10", value: "10" },
  { label: "50", value: "50" },
  { label: "100", value: "100" },
  { label: "120", value: "120" },
];

function formatAmount(n: number): string {
  if (!Number.isFinite(n)) return "–";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e6 || (abs > 0 && abs < 1e-4)) {
    return n.toLocaleString("en-US", { maximumFractionDigits: 6, notation: "scientific" });
  }
  return n.toLocaleString("en-US", { maximumFractionDigits: 6 });
}

export default function SpeedConverter() {
  const [value, setValue] = useState("100");
  const [from, setFrom] = useState("kmh");
  const [copied, setCopied] = useState<string | null>(null);

  const fromUnit = units.find((u) => u.key === from) ?? units[0];
  const num = parseFloat(value);
  const ready = value.trim() !== "" && Number.isFinite(num);
  const ms = ready ? num * fromUnit.factor : 0;

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div>
      <CalcPanel
        icon="gauge"
        title="Convert speed between common units"
        hint="Pick a source unit. Every other unit updates live — Mach uses ~343 m/s at sea level."
        actions={<IconButton icon="eraser" label="Clear value" onClick={() => setValue("")} />}
        result={
          <div aria-live="polite">
            {!ready ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Enter a speed to see every unit.
              </p>
            ) : (
              <ul className="grid gap-3">
                {units.map((u) => {
                  const amount = ms / u.factor;
                  const display = formatAmount(amount);
                  const copyText = `${display} ${u.short}`;
                  const done = copied === u.key;
                  const isSource = u.key === fromUnit.key;
                  return (
                    <li
                      key={u.key}
                      className={`grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-2xl p-4 shadow-md ${
                        isSource
                          ? "bg-result-gradient text-panel-foreground shadow-accent/15"
                          : "border border-border bg-card text-foreground shadow-accent/5"
                      }`}
                    >
                      <div className="min-w-0">
                        <p
                          className={`text-xs ${
                            isSource ? "text-panel-foreground/70" : "text-muted-foreground"
                          }`}
                        >
                          {u.label} ({u.short})
                          {isSource ? " · source" : ""}
                        </p>
                        <p
                          className={`mt-1 font-mono text-lg font-semibold break-all ${
                            isSource ? "text-panel-accent" : "text-foreground"
                          }`}
                        >
                          {display}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(u.key, copyText)}
                        aria-label={`Copy ${u.short}`}
                        title={done ? "Copied" : `Copy ${u.short}`}
                        className={`grid size-8 shrink-0 place-items-center rounded-md border transition ${
                          isSource
                            ? "border-panel-foreground/25 hover:bg-panel-foreground/10"
                            : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                        }`}
                      >
                        <Icon name={done ? "check" : "copy"} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        }
      >
        <NumberField
          id="speed-value"
          label="Value"
          value={value}
          onChange={setValue}
          placeholder="100"
          chips={valueChips}
        />
        <div>
          <p className={fieldLabelCls}>From unit</p>
          <div className="flex flex-wrap gap-2">
            {units.map((u) => (
              <button
                key={u.key}
                type="button"
                aria-pressed={from === u.key}
                onClick={() => setFrom(u.key)}
                className={chipCls(from === u.key)}
              >
                {u.short}
              </button>
            ))}
          </div>
        </div>
      </CalcPanel>

      <FormulaCards id="speed-formulas" title="Speed formulas" icon="gauge" items={formulas} />
    </div>
  );
}
