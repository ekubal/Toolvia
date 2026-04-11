"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const selectCls = inputCls;
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

const VOLUME_TO_ML: Record<string, { label: string; factor: number }> = {
  ml: { label: "Milliliters (ml)", factor: 1 },
  l: { label: "Liters (l)", factor: 1000 },
  tsp: { label: "Teaspoons US (tsp)", factor: 4.92892159375 },
  tbsp: { label: "Tablespoons US (tbsp)", factor: 14.78676478125 },
  floz: { label: "Fluid ounces US (fl oz)", factor: 29.5735295625 },
  cup: { label: "Cups US (cup)", factor: 236.5882365 },
  pt: { label: "Pints US (pt)", factor: 473.176473 },
  qt: { label: "Quarts US (qt)", factor: 946.352946 },
  gal: { label: "Gallons US (gal)", factor: 3785.411784 },
};

const WEIGHT_TO_G: Record<string, { label: string; factor: number }> = {
  g: { label: "Grams (g)", factor: 1 },
  oz: { label: "Ounces (oz)", factor: 28.349523125 },
  lb: { label: "Pounds (lb)", factor: 453.59237 },
};

const INGREDIENTS = [
  { name: "All-purpose flour", gPerCup: 120 },
  { name: "Granulated sugar", gPerCup: 200 },
  { name: "Brown sugar (packed)", gPerCup: 220 },
  { name: "Butter", gPerCup: 227 },
  { name: "Rolled oats", gPerCup: 80 },
  { name: "Long-grain rice (dry)", gPerCup: 185 },
  { name: "Water", gPerCup: 237 },
  { name: "Whole milk", gPerCup: 244 },
];

function fmtVol(ml: number): string {
  if (!Number.isFinite(ml)) return "0";
  const abs = Math.abs(ml);
  if (abs >= 1e6) return ml.toExponential(4);
  if (abs < 0.0001 && ml !== 0) return ml.toExponential(4);
  return ml.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

function fmtWt(g: number): string {
  if (!Number.isFinite(g)) return "0";
  const abs = Math.abs(g);
  if (abs >= 1e6) return g.toExponential(4);
  if (abs < 0.0001 && g !== 0) return g.toExponential(4);
  return g.toLocaleString(undefined, { maximumFractionDigits: 4 });
}

export default function CookingConverter() {
  const [volValue, setVolValue] = useState("1");
  const [volFrom, setVolFrom] = useState("cup");
  const [wtValue, setWtValue] = useState("1");
  const [wtFrom, setWtFrom] = useState("lb");
  const [ingIndex, setIngIndex] = useState(0);
  const [cupsForIng, setCupsForIng] = useState("1");

  const vNum = parseFloat(volValue);
  const volMl =
    volValue.trim() !== "" && !Number.isNaN(vNum) ? vNum * (VOLUME_TO_ML[volFrom]?.factor ?? 1) : 0;

  const wNum = parseFloat(wtValue);
  const grams = wtValue.trim() !== "" && !Number.isNaN(wNum) ? wNum * (WEIGHT_TO_G[wtFrom]?.factor ?? 1) : 0;

  const cupN = parseFloat(cupsForIng);
  const ing = INGREDIENTS[ingIndex]!;
  const ingGrams =
    cupsForIng.trim() !== "" && !Number.isNaN(cupN) ? cupN * ing.gPerCup : 0;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Volume</h3>
        <div className="mb-4 flex flex-wrap items-end gap-4">
          <div className="min-w-[120px] flex-1">
            <label htmlFor="cook-vol-val" className={labelCls}>
              Amount
            </label>
            <input
              id="cook-vol-val"
              type="number"
              min={0}
              step="any"
              value={volValue}
              onChange={(e) => setVolValue(e.target.value)}
              className={inputCls}
            />
          </div>
          <div className="min-w-[200px] flex-2">
            <label htmlFor="cook-vol-unit" className={labelCls}>
              From unit
            </label>
            <select id="cook-vol-unit" value={volFrom} onChange={(e) => setVolFrom(e.target.value)} className={selectCls}>
              {Object.entries(VOLUME_TO_ML).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {Object.entries(VOLUME_TO_ML).map(([k, meta]) => {
            const ml = volMl;
            const out = ml / meta.factor;
            return (
              <div key={k} className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                <span className="text-foreground/70">{meta.label}</span>
                <span className={k === volFrom ? resultCls : "font-mono font-semibold text-foreground"}>{fmtVol(out)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Weight</h3>
        <div className="mb-4 flex flex-wrap items-end gap-4">
          <div className="min-w-[120px] flex-1">
            <label htmlFor="cook-wt-val" className={labelCls}>
              Amount
            </label>
            <input
              id="cook-wt-val"
              type="number"
              min={0}
              step="any"
              value={wtValue}
              onChange={(e) => setWtValue(e.target.value)}
              className={inputCls}
            />
          </div>
          <div className="min-w-[180px] flex-1">
            <label htmlFor="cook-wt-unit" className={labelCls}>
              From unit
            </label>
            <select id="cook-wt-unit" value={wtFrom} onChange={(e) => setWtFrom(e.target.value)} className={selectCls}>
              {Object.entries(WEIGHT_TO_G).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {Object.entries(WEIGHT_TO_G).map(([k, meta]) => {
            const out = grams / meta.factor;
            return (
              <div key={k} className="flex flex-col gap-1 rounded-lg border border-border p-3">
                <span className="text-xs font-medium text-foreground/70">{meta.label}</span>
                <span className={k === wtFrom ? resultCls : "font-mono text-sm font-semibold text-foreground"}>{fmtWt(out)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Common ingredients (US cup to weight)</h3>
        <p className="mb-3 text-xs text-foreground/60">Approximate weights for leveling recipes. Packing and humidity affect results.</p>
        <div className="mb-4 flex flex-wrap items-end gap-4">
          <div className="min-w-[200px] flex-1">
            <label htmlFor="cook-ing" className={labelCls}>
              Ingredient
            </label>
            <select id="cook-ing" value={ingIndex} onChange={(e) => setIngIndex(Number(e.target.value))} className={selectCls}>
              {INGREDIENTS.map((item, i) => (
                <option key={item.name} value={i}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-[120px] flex-1">
            <label htmlFor="cook-cups" className={labelCls}>
              US cups
            </label>
            <input
              id="cook-cups"
              type="number"
              min={0}
              step="any"
              value={cupsForIng}
              onChange={(e) => setCupsForIng(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <p className="mb-1 text-sm font-medium text-foreground/70">Approximate grams</p>
          <div className={resultCls}>{fmtWt(ingGrams)} g</div>
        </div>
      </div>
    </div>
  );
}
