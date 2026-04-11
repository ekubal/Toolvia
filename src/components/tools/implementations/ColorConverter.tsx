"use client";

import { useState, useEffect } from "react";

interface RGB { r: number; g: number; b: number }
interface HSL { h: number; s: number; l: number }

function hexToRgb(hex: string): RGB | null {
  const match = hex.replace("#", "").match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!match) return null;
  return { r: parseInt(match[1], 16), g: parseInt(match[2], 16), b: parseInt(match[3], 16) };
}

function rgbToHex(rgb: RGB): string {
  return `#${[rgb.r, rgb.g, rgb.b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(hsl: HSL): RGB {
  const s = hsl.s / 100, l = hsl.l / 100;
  if (s === 0) { const v = Math.round(l * 255); return { r: v, g: v, b: v }; }
  const h = hsl.h / 360;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t: number) => {
    if (t < 0) t += 1; if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(h + 1 / 3) * 255),
    g: Math.round(hue2rgb(h) * 255),
    b: Math.round(hue2rgb(h - 1 / 3) * 255),
  };
}

export default function ColorConverter() {
  const [hex, setHex] = useState("#6366f1");
  const [rgb, setRgb] = useState<RGB>({ r: 99, g: 102, b: 241 });
  const [hsl, setHsl] = useState<HSL>({ h: 239, s: 84, l: 67 });
  const [activeInput, setActiveInput] = useState<"hex" | "rgb" | "hsl">("hex");

  useEffect(() => {
    if (activeInput === "hex") {
      const parsed = hexToRgb(hex);
      if (parsed) { setRgb(parsed); setHsl(rgbToHsl(parsed)); }
    }
  }, [hex, activeInput]);

  useEffect(() => {
    if (activeInput === "rgb") {
      setHex(rgbToHex(rgb));
      setHsl(rgbToHsl(rgb));
    }
  }, [rgb, activeInput]);

  useEffect(() => {
    if (activeInput === "hsl") {
      const converted = hslToRgb(hsl);
      setRgb(converted);
      setHex(rgbToHex(converted));
    }
  }, [hsl, activeInput]);

  const inputCls =
    "w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none";

  return (
    <div className="space-y-6">
      <div
        className="h-24 rounded-xl border border-gray-200 shadow-inner"
        style={{ backgroundColor: hex }}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="color-hex" className="mb-1 block text-sm font-medium text-gray-700">HEX</label>
          <input
            id="color-hex"
            className={inputCls}
            value={hex}
            onFocus={() => setActiveInput("hex")}
            onChange={(e) => { setActiveInput("hex"); setHex(e.target.value); }}
          />
        </div>
        <div>
          <label htmlFor="color-rgb-r" className="mb-1 block text-sm font-medium text-gray-700">RGB</label>
          <div className="flex gap-1">
            {(["r", "g", "b"] as const).map((ch) => (
              <input
                key={ch}
                id={ch === "r" ? "color-rgb-r" : undefined}
                type="number"
                min={0}
                max={255}
                className={inputCls}
                value={rgb[ch]}
                onFocus={() => setActiveInput("rgb")}
                onChange={(e) => {
                  setActiveInput("rgb");
                  setRgb((prev) => ({ ...prev, [ch]: Math.min(255, Math.max(0, parseInt(e.target.value) || 0)) }));
                }}
              />
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="color-hsl-h" className="mb-1 block text-sm font-medium text-gray-700">HSL</label>
          <div className="flex gap-1">
            {(["h", "s", "l"] as const).map((ch) => {
              const max = ch === "h" ? 360 : 100;
              return (
                <input
                  key={ch}
                  id={ch === "h" ? "color-hsl-h" : undefined}
                  type="number"
                  min={0}
                  max={max}
                  className={inputCls}
                  value={hsl[ch]}
                  onFocus={() => setActiveInput("hsl")}
                  onChange={(e) => {
                    setActiveInput("hsl");
                    setHsl((prev) => ({ ...prev, [ch]: Math.min(max, Math.max(0, parseInt(e.target.value) || 0)) }));
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-sm text-gray-500">
        <code className="rounded bg-gray-100 px-2 py-1">{hex}</code>
        <code className="rounded bg-gray-100 px-2 py-1">rgb({rgb.r}, {rgb.g}, {rgb.b})</code>
        <code className="rounded bg-gray-100 px-2 py-1">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</code>
      </div>
    </div>
  );
}
