"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const selectCls = inputCls;
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

const PRESETS = [
  { label: "16:9", w: 16, h: 9 },
  { label: "4:3", w: 4, h: 3 },
  { label: "1:1", w: 1, h: 1 },
  { label: "21:9", w: 21, h: 9 },
  { label: "9:16", w: 9, h: 16 },
];

export default function AspectRatioCalculator() {
  const [mode, setMode] = useState<"dimensions" | "ratio">("dimensions");
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const [ratioW, setRatioW] = useState("16");
  const [ratioH, setRatioH] = useState("9");
  const [knownSide, setKnownSide] = useState<"width" | "height">("width");
  const [knownValue, setKnownValue] = useState("1920");

  const wNum = parseFloat(width);
  const hNum = parseFloat(height);
  let simplified = "";
  let decimalRatio = "";
  if (mode === "dimensions" && width.trim() !== "" && height.trim() !== "" && !Number.isNaN(wNum) && !Number.isNaN(hNum) && hNum !== 0) {
    const g = gcd(wNum, hNum);
    const rw = Math.round(wNum / g);
    const rh = Math.round(hNum / g);
    simplified = `${rw}:${rh}`;
    decimalRatio = (wNum / hNum).toLocaleString(undefined, { maximumFractionDigits: 6 });
  }

  const rwNum = parseFloat(ratioW);
  const rhNum = parseFloat(ratioH);
  const kv = parseFloat(knownValue);
  let computedOther = "";
  if (
    mode === "ratio" &&
    ratioW.trim() !== "" &&
    ratioH.trim() !== "" &&
    knownValue.trim() !== "" &&
    !Number.isNaN(rwNum) &&
    !Number.isNaN(rhNum) &&
    !Number.isNaN(kv) &&
    rwNum > 0 &&
    rhNum > 0
  ) {
    if (knownSide === "width") {
      const other = (kv * rhNum) / rwNum;
      computedOther = other.toLocaleString(undefined, { maximumFractionDigits: 4 });
    } else {
      const other = (kv * rwNum) / rhNum;
      computedOther = other.toLocaleString(undefined, { maximumFractionDigits: 4 });
    }
  }

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Mode</h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("dimensions")}
            className={`rounded-lg border border-border px-3 py-1.5 text-sm ${mode === "dimensions" ? "bg-accent text-white" : "bg-background text-foreground"}`}
          >
            From width and height
          </button>
          <button
            type="button"
            onClick={() => setMode("ratio")}
            className={`rounded-lg border border-border px-3 py-1.5 text-sm ${mode === "ratio" ? "bg-accent text-white" : "bg-background text-foreground"}`}
          >
            From ratio and one side
          </button>
        </div>
      </div>

      {mode === "dimensions" ? (
        <div className={cardCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Dimensions</h3>
          <div className="mb-4 flex flex-wrap gap-4">
            <div className="min-w-[140px] flex-1">
              <label htmlFor="ar-width" className={labelCls}>
                Width
              </label>
              <input
                id="ar-width"
                type="number"
                min={0}
                step="any"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className={inputCls}
              />
            </div>
            <div className="min-w-[140px] flex-1">
              <label htmlFor="ar-height" className={labelCls}>
                Height
              </label>
              <input
                id="ar-height"
                type="number"
                min={0}
                step="any"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
          <p className="mb-2 text-sm font-medium text-foreground/70">Presets</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setWidth(String(p.w));
                  setHeight(String(p.h));
                }}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm hover:bg-accent/10"
              >
                {p.label}
              </button>
            ))}
          </div>
          {simplified ? (
            <div>
              <p className="mb-1 text-sm font-medium text-foreground/70">Simplified ratio</p>
              <div className={resultCls}>{simplified}</div>
              <p className="mt-2 text-xs text-foreground/60">Width to height (decimal): {decimalRatio}</p>
            </div>
          ) : (
            <p className="text-sm text-foreground/60">Enter positive width and height (height not zero).</p>
          )}
        </div>
      ) : (
        <div className={cardCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Ratio and one dimension</h3>
          <div className="mb-4 flex flex-wrap gap-4">
            <div className="min-w-[100px] flex-1">
              <label htmlFor="ar-rw" className={labelCls}>
                Ratio width
              </label>
              <input id="ar-rw" type="number" min={0} step="any" value={ratioW} onChange={(e) => setRatioW(e.target.value)} className={inputCls} />
            </div>
            <div className="min-w-[100px] flex-1">
              <label htmlFor="ar-rh" className={labelCls}>
                Ratio height
              </label>
              <input id="ar-rh" type="number" min={0} step="any" value={ratioH} onChange={(e) => setRatioH(e.target.value)} className={inputCls} />
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="ar-known-side" className={labelCls}>
              Known side
            </label>
            <select
              id="ar-known-side"
              value={knownSide}
              onChange={(e) => setKnownSide(e.target.value as "width" | "height")}
              className={selectCls}
            >
              <option value="width">Width (compute height)</option>
              <option value="height">Height (compute width)</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="ar-known-val" className={labelCls}>
              {knownSide === "width" ? "Width value" : "Height value"}
            </label>
            <input
              id="ar-known-val"
              type="number"
              min={0}
              step="any"
              value={knownValue}
              onChange={(e) => setKnownValue(e.target.value)}
              className={inputCls}
            />
          </div>
          <p className="mb-2 text-sm font-medium text-foreground/70">Presets (fill ratio fields)</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setRatioW(String(p.w));
                  setRatioH(String(p.h));
                }}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm hover:bg-accent/10"
              >
                {p.label}
              </button>
            ))}
          </div>
          {computedOther ? (
            <div>
              <p className="mb-1 text-sm font-medium text-foreground/70">
                {knownSide === "width" ? "Computed height" : "Computed width"}
              </p>
              <div className={resultCls}>{computedOther}</div>
            </div>
          ) : (
            <p className="text-sm text-foreground/60">Enter a valid ratio (both parts positive) and a known dimension.</p>
          )}
        </div>
      )}
    </div>
  );
}
