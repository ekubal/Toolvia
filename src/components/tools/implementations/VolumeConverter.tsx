"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const selectCls = inputCls;
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

const UNITS: Record<string, { label: string; toL: number }> = {
  ml: { label: "Milliliters (ml)", toL: 0.001 },
  l: { label: "Liters (l)", toL: 1 },
  m3: { label: "Cubic meters (m³)", toL: 1000 },
  tsp: { label: "Teaspoons US (tsp)", toL: 0.00492892159375 },
  tbsp: { label: "Tablespoons US (tbsp)", toL: 0.01478676478125 },
  floz: { label: "Fluid ounces US (fl oz)", toL: 0.0295735295625 },
  cup: { label: "Cups US (cup)", toL: 0.2365882365 },
  pt: { label: "Pints US (pt)", toL: 0.473176473 },
  qt: { label: "Quarts US (qt)", toL: 0.946352946 },
  gal: { label: "Gallons US (gal)", toL: 3.785411784 },
};

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const a = Math.abs(n);
  if (a >= 1e9 || (a < 1e-9 && n !== 0)) return n.toExponential(6);
  return n.toLocaleString(undefined, { maximumFractionDigits: 10 });
}

export default function VolumeConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("l");

  const num = parseFloat(value);
  const factor = UNITS[from]?.toL ?? 1;
  const liters = value.trim() !== "" && !Number.isNaN(num) ? num * factor : 0;

  return (
    <div className={cardCls}>
      <h3 className="mb-3 text-sm font-semibold text-foreground/80">Convert volume (US customary where noted)</h3>
      <div className="mb-4 flex flex-wrap items-end gap-4">
        <div className="min-w-[120px] flex-1">
          <label htmlFor="vol-val" className={labelCls}>
            Value
          </label>
          <input id="vol-val" type="number" min={0} step="any" value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />
        </div>
        <div className="min-w-[220px] flex-2">
          <label htmlFor="vol-from" className={labelCls}>
            From unit
          </label>
          <select id="vol-from" value={from} onChange={(e) => setFrom(e.target.value)} className={selectCls}>
            {Object.entries(UNITS).map(([k, u]) => (
              <option key={k} value={k}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        {Object.entries(UNITS).map(([k, u]) => {
          const out = liters / u.toL;
          return (
            <div key={k} className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm">
              <span className="text-foreground/70">{u.label}</span>
              <span className={k === from ? resultCls : "shrink-0 font-mono text-sm font-semibold text-foreground"}>{fmt(out)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
