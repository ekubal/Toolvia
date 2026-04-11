"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const selectCls = inputCls;
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

const UNITS: Record<string, { label: string; toPa: number }> = {
  pa: { label: "Pascal (Pa)", toPa: 1 },
  kpa: { label: "Kilopascal (kPa)", toPa: 1000 },
  bar: { label: "Bar", toPa: 100000 },
  psi: { label: "Pounds per square inch (psi)", toPa: 6894.757293168 },
  atm: { label: "Standard atmosphere (atm)", toPa: 101325 },
  mmhg: { label: "Millimeter of mercury (mmHg, torr)", toPa: 133.322387415 },
  inhg: { label: "Inch of mercury (inHg)", toPa: 3386.388640341 },
};

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const a = Math.abs(n);
  if (a >= 1e15 || (a < 1e-12 && n !== 0)) return n.toExponential(8);
  return n.toLocaleString(undefined, { maximumFractionDigits: 10 });
}

export default function PressureConverter() {
  const [value, setValue] = useState("101325");
  const [from, setFrom] = useState("pa");

  const num = parseFloat(value);
  const factor = UNITS[from]?.toPa ?? 1;
  const pa = value.trim() !== "" && !Number.isNaN(num) ? num * factor : 0;

  return (
    <div className={cardCls}>
      <h3 className="mb-3 text-sm font-semibold text-foreground/80">Convert pressure</h3>
      <div className="mb-4 flex flex-wrap items-end gap-4">
        <div className="min-w-[120px] flex-1">
          <label htmlFor="press-val" className={labelCls}>
            Value
          </label>
          <input id="press-val" type="number" step="any" value={value} onChange={(e) => setValue(e.target.value)} className={inputCls} />
        </div>
        <div className="min-w-[240px] flex-2">
          <label htmlFor="press-from" className={labelCls}>
            From unit
          </label>
          <select id="press-from" value={from} onChange={(e) => setFrom(e.target.value)} className={selectCls}>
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
          const out = pa / u.toPa;
          return (
            <div key={k} className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm">
              <span className="pr-2 text-foreground/70">{u.label}</span>
              <span className={k === from ? resultCls : "shrink-0 font-mono text-sm font-semibold text-foreground"}>{fmt(out)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
