"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const selectCls = inputCls;
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

type SystemKey = "usm" | "usw" | "eu" | "uk" | "jp";

const SHOE_ROWS: { usM: number; usW: number; uk: number; eu: number; jp: number }[] = [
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

function getKey(row: (typeof SHOE_ROWS)[0], sys: SystemKey): number {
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
    default:
      return row.usM;
  }
}

function interpolateRows(value: number, sys: SystemKey): (typeof SHOE_ROWS)[0] {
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

const SYSTEMS: { key: SystemKey; label: string }[] = [
  { key: "usm", label: "US Men" },
  { key: "usw", label: "US Women" },
  { key: "eu", label: "EU" },
  { key: "uk", label: "UK" },
  { key: "jp", label: "JP (cm)" },
];

function fmt(n: number): string {
  const rounded = Math.abs(n - Math.round(n)) < 0.05 ? Math.round(n) : Math.round(n * 2) / 2;
  return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(1);
}

export default function ShoeSizeConverter() {
  const [system, setSystem] = useState<SystemKey>("usm");
  const [sizeInput, setSizeInput] = useState("9");

  const parsed = parseFloat(sizeInput);
  const row = !Number.isNaN(parsed) && sizeInput.trim() !== "" ? interpolateRows(parsed, system) : null;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Your size</h3>
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-[160px] flex-1">
            <label htmlFor="shoe-system" className={labelCls}>
              System
            </label>
            <select id="shoe-system" value={system} onChange={(e) => setSystem(e.target.value as SystemKey)} className={selectCls}>
              {SYSTEMS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-[120px] flex-1">
            <label htmlFor="shoe-size" className={labelCls}>
              Size
            </label>
            <input
              id="shoe-size"
              type="number"
              step="any"
              value={sizeInput}
              onChange={(e) => setSizeInput(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <p className="mt-3 text-xs text-foreground/60">
          Approximate conversion from common retail charts. Brands vary; try shoes on when possible.
        </p>
      </div>

      {row ? (
        <div className={cardCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Equivalent sizes</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SYSTEMS.map((s) => {
              const v =
                s.key === "usm"
                  ? row.usM
                  : s.key === "usw"
                    ? row.usW
                    : s.key === "eu"
                      ? row.eu
                      : s.key === "uk"
                        ? row.uk
                        : row.jp;
              const active = s.key === system;
              return (
                <div
                  key={s.key}
                  className={`rounded-lg border border-border p-3 text-center ${active ? "ring-2 ring-accent/40" : ""}`}
                >
                  <div className="text-xs font-medium text-foreground/70">{s.label}</div>
                  <div className={active ? resultCls + " mt-2" : "mt-2 font-mono text-sm font-semibold text-foreground"}>{fmt(v)}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-sm text-foreground/60">Enter a numeric size.</p>
      )}
    </div>
  );
}
