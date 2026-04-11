"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const selectCls = inputCls;
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

const UNITS: Record<string, { label: string; toM2: number }> = {
  sqmm: { label: "Square millimeters (mm²)", toM2: 1e-6 },
  sqcm: { label: "Square centimeters (cm²)", toM2: 1e-4 },
  sqm: { label: "Square meters (m²)", toM2: 1 },
  sqkm: { label: "Square kilometers (km²)", toM2: 1e6 },
  sqin: { label: "Square inches (in²)", toM2: 0.00064516 },
  sqft: { label: "Square feet (ft²)", toM2: 0.09290304 },
  sqyd: { label: "Square yards (yd²)", toM2: 0.83612736 },
  acre: { label: "Acres", toM2: 4046.8564224 },
  ha: { label: "Hectares (ha)", toM2: 10000 },
  sqmi: { label: "Square miles (mi²)", toM2: 2589988.110336 },
};

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const a = Math.abs(n);
  if (a >= 1e12 || (a < 1e-8 && n !== 0)) return n.toExponential(6);
  return n.toLocaleString(undefined, { maximumFractionDigits: 8 });
}

export default function AreaConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("sqm");

  const num = parseFloat(value);
  const factor = UNITS[from]?.toM2 ?? 1;
  const m2 = value.trim() !== "" && !Number.isNaN(num) ? num * factor : 0;

  return (
    <div className={cardCls}>
      <h3 className="mb-3 text-sm font-semibold text-foreground/80">Convert area</h3>
      <div className="mb-4 flex flex-wrap items-end gap-4">
        <div className="min-w-[120px] flex-1">
          <label htmlFor="area-val" className={labelCls}>
            Value
          </label>
          <input id="area-val" type="number" min={0} step="any" value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />
        </div>
        <div className="min-w-[220px] flex-2">
          <label htmlFor="area-from" className={labelCls}>
            From unit
          </label>
          <select id="area-from" value={from} onChange={(e) => setFrom(e.target.value)} className={selectCls}>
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
          const out = m2 / u.toM2;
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
