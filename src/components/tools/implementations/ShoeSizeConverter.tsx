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

type SystemKey = "usm" | "usw" | "eu" | "uk" | "jp";

type ShoeRow = { usM: number; usW: number; uk: number; eu: number; jp: number };

const SHOE_ROWS: ShoeRow[] = [
  { usM: 3, usW: 4.5, uk: 2, eu: 35, jp: 22 },
  { usM: 3.5, usW: 5, uk: 2.5, eu: 35.5, jp: 22.5 },
  { usM: 4, usW: 5.5, uk: 3, eu: 36, jp: 23 },
  { usM: 4.5, usW: 6, uk: 3.5, eu: 37, jp: 23.5 },
  { usM: 5, usW: 6.5, uk: 4, eu: 37.5, jp: 24 },
  { usM: 5.5, usW: 7, uk: 4.5, eu: 38, jp: 24.5 },
  { usM: 6, usW: 7.5, uk: 5, eu: 39, jp: 25 },
  { usM: 6.5, usW: 8, uk: 5.5, eu: 39.5, jp: 25.5 },
  { usM: 7, usW: 8.5, uk: 6, eu: 40, jp: 25.5 },
  { usM: 7.5, usW: 9, uk: 6.5, eu: 40.5, jp: 26 },
  { usM: 8, usW: 9.5, uk: 7, eu: 41, jp: 26.5 },
  { usM: 8.5, usW: 10, uk: 7.5, eu: 42, jp: 27 },
  { usM: 9, usW: 10.5, uk: 8, eu: 42.5, jp: 27.5 },
  { usM: 9.5, usW: 11, uk: 8.5, eu: 43, jp: 27.5 },
  { usM: 10, usW: 11.5, uk: 9, eu: 44, jp: 28 },
  { usM: 10.5, usW: 12, uk: 9.5, eu: 44.5, jp: 28.5 },
  { usM: 11, usW: 12.5, uk: 10, eu: 45, jp: 29 },
  { usM: 11.5, usW: 13, uk: 10.5, eu: 45.5, jp: 29.5 },
  { usM: 12, usW: 13.5, uk: 11, eu: 46, jp: 30 },
  { usM: 12.5, usW: 14, uk: 11.5, eu: 46.5, jp: 30.5 },
  { usM: 13, usW: 14.5, uk: 12, eu: 47, jp: 31 },
];

const SYSTEMS: { key: SystemKey; label: string; short: string; chips: number[] }[] = [
  { key: "usm", label: "US Men", short: "US M", chips: [7, 8, 9, 10, 11, 12] },
  { key: "usw", label: "US Women", short: "US W", chips: [6, 7, 8, 9, 10, 11] },
  { key: "eu", label: "EU", short: "EU", chips: [38, 40, 42, 43, 44, 46] },
  { key: "uk", label: "UK", short: "UK", chips: [5, 6, 7, 8, 9, 10] },
  { key: "jp", label: "Japan (cm)", short: "JP cm", chips: [24, 25, 26, 27, 28, 29] },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "footprints",
    title: "Retail chart mapping",
    formula: "look up nearest tabulated sizes",
    example: "US Men 9 maps to about EU 42.5, UK 8 and JP 27.5 cm on this chart.",
  },
  {
    icon: "trendingUp",
    title: "Half sizes",
    formula: "linear interpolation between rows",
    example: "A size between two chart rows is blended so EU/UK/JP stay consistent.",
  },
  {
    icon: "info",
    title: "Brand variance",
    formula: "same number ≠ same fit",
    example: "Nike, Adidas and dress shoes often differ by half a size. Treat results as a guide.",
  },
  {
    icon: "route",
    title: "Japan (cm)",
    formula: "JP ≈ foot length in centimetres",
    example: "Japanese sizing is close to Mondopoint (foot length). Measure heel to toe for a better match.",
  },
];

function getKey(row: ShoeRow, sys: SystemKey): number {
  switch (sys) {
    case "usm":
      return row.usM;
    case "usw":
      return row.usW;
    case "eu":
      return row.eu;
    case "uk":
      return row.uk;
    case "jp":
      return row.jp;
  }
}

function rowValue(row: ShoeRow, sys: SystemKey): number {
  return getKey(row, sys);
}

function interpolateRows(value: number, sys: SystemKey): ShoeRow {
  const sorted = [...SHOE_ROWS].sort((a, b) => getKey(a, sys) - getKey(b, sys));
  if (value <= getKey(sorted[0]!, sys)) return sorted[0]!;
  const last = sorted[sorted.length - 1]!;
  if (value >= getKey(last, sys)) return last;

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i]!;
    const b = sorted[i + 1]!;
    const ka = getKey(a, sys);
    const kb = getKey(b, sys);
    if (value >= ka && value <= kb) {
      const t = kb === ka ? 0 : (value - ka) / (kb - ka);
      return {
        usM: a.usM + t * (b.usM - a.usM),
        usW: a.usW + t * (b.usW - a.usW),
        uk: a.uk + t * (b.uk - a.uk),
        eu: a.eu + t * (b.eu - a.eu),
        jp: a.jp + t * (b.jp - a.jp),
      };
    }
  }
  return last;
}

function fmt(n: number): string {
  const rounded = Math.abs(n - Math.round(n)) < 0.05 ? Math.round(n) : Math.round(n * 2) / 2;
  return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(1);
}

export default function ShoeSizeConverter() {
  const [system, setSystem] = useState<SystemKey>("usm");
  const [sizeInput, setSizeInput] = useState("9");
  const [copied, setCopied] = useState<string | null>(null);

  const cfg = SYSTEMS.find((s) => s.key === system)!;
  const parsed = parseFloat(sizeInput);
  const ready = sizeInput.trim() !== "" && Number.isFinite(parsed);
  const row = ready ? interpolateRows(parsed, system) : null;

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
        icon="footprints"
        title="Convert your shoe size across regions"
        hint="Approximate retail chart with interpolation. Brands vary — try shoes on when you can."
        actions={
          <IconButton
            icon="eraser"
            label="Clear size"
            onClick={() => setSizeInput("")}
          />
        }
        result={
          <div aria-live="polite">
            {!row ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Enter a size to see equivalents in every system.
              </p>
            ) : (
              <ul className="grid gap-3">
                {SYSTEMS.map((s) => {
                  const v = rowValue(row, s.key);
                  const display = fmt(v);
                  const copyText = `${s.label}: ${display}`;
                  const done = copied === s.key;
                  const isSource = s.key === system;
                  return (
                    <li
                      key={s.key}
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
                          {s.label}
                          {isSource ? " · source" : ""}
                        </p>
                        <p
                          className={`mt-1 font-mono text-2xl font-semibold ${
                            isSource ? "text-panel-accent" : "text-foreground"
                          }`}
                        >
                          {display}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(s.key, copyText)}
                        aria-label={`Copy ${s.label}`}
                        title={done ? "Copied" : `Copy ${s.label}`}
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
        <div>
          <p className={fieldLabelCls}>Sizing system</p>
          <div className="flex flex-wrap gap-2">
            {SYSTEMS.map((s) => (
              <button
                key={s.key}
                type="button"
                aria-pressed={system === s.key}
                onClick={() => setSystem(s.key)}
                className={chipCls(system === s.key)}
              >
                {s.short}
              </button>
            ))}
          </div>
        </div>
        <NumberField
          id="shoe-size"
          label={`Size (${cfg.label})`}
          value={sizeInput}
          onChange={setSizeInput}
          placeholder={String(cfg.chips[2])}
          chips={cfg.chips.map((n) => ({ label: String(n), value: String(n) }))}
        />
      </CalcPanel>

      <FormulaCards id="shoe-notes" title="How conversion works" icon="footprints" items={formulas} />
    </div>
  );
}
