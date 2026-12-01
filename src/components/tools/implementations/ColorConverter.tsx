"use client";

import { useMemo, useState } from "react";
import { Icon, type IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  ModeTabs,
  chipCls,
  fieldCls,
  fieldLabelCls,
} from "@/components/tools/calculator-ui";

interface RGB {
  r: number;
  g: number;
  b: number;
}
interface HSL {
  h: number;
  s: number;
  l: number;
}

type Mode = "hex" | "rgb" | "hsl";

const modes: { id: Mode; label: string; icon: IconName; title: string; hint: string }[] = [
  {
    id: "hex",
    label: "HEX",
    icon: "code",
    title: "Enter a HEX color",
    hint: "Six-digit hex like #6366f1. #RGB shorthand is expanded.",
  },
  {
    id: "rgb",
    label: "RGB",
    icon: "palette",
    title: "Enter RGB channels",
    hint: "Each channel from 0 to 255.",
  },
  {
    id: "hsl",
    label: "HSL",
    icon: "gauge",
    title: "Enter HSL values",
    hint: "Hue 0–360, saturation and lightness 0–100%.",
  },
];

const samples = [
  { label: "Indigo", hex: "#6366f1" },
  { label: "Coral", hex: "#ff6b6b" },
  { label: "Mint", hex: "#2dd4bf" },
  { label: "Ink", hex: "#0f172a" },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "code",
    title: "HEX",
    formula: "#RRGGBB",
    example: "#6366f1 is red 99, green 102, blue 241 in hex pairs.",
  },
  {
    icon: "palette",
    title: "RGB",
    formula: "rgb(r, g, b)",
    example: "Each channel is 0–255. Used widely in CSS and design tools.",
  },
  {
    icon: "gauge",
    title: "HSL",
    formula: "hsl(h, s%, l%)",
    example: "Hue is the angle on the color wheel; S and L control vividness and brightness.",
  },
  {
    icon: "info",
    title: "Round-trips",
    formula: "HEX ↔ RGB exact · HSL may round",
    example: "HSL uses percentages, so converting back to HEX can differ by a channel or two.",
  },
];

function normalizeHex(raw: string): string | null {
  let h = raw.trim().replace(/^#/, "");
  if (/^[a-f\d]{3}$/i.test(h)) {
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (!/^[a-f\d]{6}$/i.test(h)) return null;
  return `#${h.toLowerCase()}`;
}

function hexToRgb(hex: string): RGB | null {
  const n = normalizeHex(hex);
  if (!n) return null;
  const m = n.slice(1).match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbToHex(rgb: RGB): string {
  return `#${[rgb.r, rgb.g, rgb.b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255,
    g = rgb.g / 255,
    b = rgb.b / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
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
  const s = hsl.s / 100,
    l = hsl.l / 100;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const h = hsl.h / 360;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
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

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export default function ColorConverter() {
  const [mode, setMode] = useState<Mode>("hex");
  const [hexInput, setHexInput] = useState("#6366f1");
  const [rgb, setRgb] = useState<RGB>({ r: 99, g: 102, b: 241 });
  const [hsl, setHsl] = useState<HSL>({ h: 239, s: 84, l: 67 });
  const [copied, setCopied] = useState<string | null>(null);

  const cfg = modes.find((m) => m.id === mode)!;

  const resolved = useMemo(() => {
    if (mode === "hex") {
      const parsed = hexToRgb(hexInput);
      if (!parsed) return null;
      return { rgb: parsed, hex: rgbToHex(parsed), hsl: rgbToHsl(parsed) };
    }
    if (mode === "rgb") {
      const clean = {
        r: clamp(Math.round(rgb.r), 0, 255),
        g: clamp(Math.round(rgb.g), 0, 255),
        b: clamp(Math.round(rgb.b), 0, 255),
      };
      return { rgb: clean, hex: rgbToHex(clean), hsl: rgbToHsl(clean) };
    }
    const clean = {
      h: clamp(Math.round(hsl.h), 0, 360),
      s: clamp(Math.round(hsl.s), 0, 100),
      l: clamp(Math.round(hsl.l), 0, 100),
    };
    const converted = hslToRgb(clean);
    return { rgb: converted, hex: rgbToHex(converted), hsl: clean };
  }, [mode, hexInput, rgb, hsl]);

  const applyHex = (hex: string) => {
    setMode("hex");
    setHexInput(hex);
    const parsed = hexToRgb(hex);
    if (parsed) {
      setRgb(parsed);
      setHsl(rgbToHsl(parsed));
    }
  };

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
    } catch {
      /* ignore */
    }
  };

  const outputs = resolved
    ? [
        { id: "hex", label: "HEX", value: resolved.hex },
        { id: "rgb", label: "RGB", value: `rgb(${resolved.rgb.r}, ${resolved.rgb.g}, ${resolved.rgb.b})` },
        {
          id: "hsl",
          label: "HSL",
          value: `hsl(${resolved.hsl.h}, ${resolved.hsl.s}%, ${resolved.hsl.l}%)`,
        },
      ]
    : [];

  return (
    <div>
      <ModeTabs label="Input format" modes={modes} active={mode} onChange={setMode} />

      <CalcPanel
        tabId={mode}
        icon={cfg.icon}
        title={cfg.title}
        hint={cfg.hint}
        actions={
          <IconButton
            icon="eraser"
            label="Reset to indigo"
            onClick={() => applyHex("#6366f1")}
          />
        }
        result={
          <div aria-live="polite" className="space-y-4">
            <div
              className="h-28 rounded-2xl border border-border shadow-inner"
              style={{ backgroundColor: resolved?.hex ?? "#e5e7eb" }}
              title={resolved?.hex ?? "Invalid color"}
            />
            {!resolved ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Enter a valid color to see HEX, RGB and HSL.
              </p>
            ) : (
              <ul className="grid gap-3">
                {outputs.map((o) => {
                  const done = copied === o.id;
                  return (
                    <li
                      key={o.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-2xl bg-result-gradient p-4 text-panel-foreground shadow-md shadow-accent/15"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-panel-foreground/70">{o.label}</p>
                        <p className="mt-1 font-mono text-sm break-all text-panel-accent">{o.value}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(o.id, o.value)}
                        aria-label={`Copy ${o.label}`}
                        title={done ? "Copied" : `Copy ${o.label}`}
                        className="grid size-8 shrink-0 place-items-center rounded-md border border-panel-foreground/25 transition hover:bg-panel-foreground/10"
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
        {mode === "hex" && (
          <div>
            <label htmlFor="color-hex" className={fieldLabelCls}>
              HEX
            </label>
            <input
              id="color-hex"
              value={hexInput}
              onChange={(e) => setHexInput(e.target.value)}
              placeholder="#6366f1"
              spellCheck={false}
              className={`${fieldCls} font-mono text-base`}
            />
            <div className="mt-4">
              <p className={fieldLabelCls}>Try a sample</p>
              <div className="flex flex-wrap gap-2">
                {samples.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    aria-pressed={normalizeHex(hexInput) === s.hex}
                    onClick={() => applyHex(s.hex)}
                    className={chipCls(normalizeHex(hexInput) === s.hex)}
                  >
                    <span
                      className="mr-1.5 inline-block size-3 rounded-full border border-border"
                      style={{ backgroundColor: s.hex }}
                    />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === "rgb" && (
          <div className="grid grid-cols-3 gap-3">
            {(["r", "g", "b"] as const).map((ch) => (
              <div key={ch}>
                <label htmlFor={`color-rgb-${ch}`} className={fieldLabelCls}>
                  {ch.toUpperCase()}
                </label>
                <input
                  id={`color-rgb-${ch}`}
                  type="number"
                  min={0}
                  max={255}
                  value={rgb[ch]}
                  onChange={(e) =>
                    setRgb((prev) => ({
                      ...prev,
                      [ch]: clamp(parseInt(e.target.value, 10) || 0, 0, 255),
                    }))
                  }
                  className={`${fieldCls} font-mono text-base`}
                />
              </div>
            ))}
          </div>
        )}

        {mode === "hsl" && (
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                ["h", 360],
                ["s", 100],
                ["l", 100],
              ] as const
            ).map(([ch, max]) => (
              <div key={ch}>
                <label htmlFor={`color-hsl-${ch}`} className={fieldLabelCls}>
                  {ch.toUpperCase()}
                  {ch !== "h" ? " %" : ""}
                </label>
                <input
                  id={`color-hsl-${ch}`}
                  type="number"
                  min={0}
                  max={max}
                  value={hsl[ch]}
                  onChange={(e) =>
                    setHsl((prev) => ({
                      ...prev,
                      [ch]: clamp(parseInt(e.target.value, 10) || 0, 0, max),
                    }))
                  }
                  className={`${fieldCls} font-mono text-base`}
                />
              </div>
            ))}
          </div>
        )}
      </CalcPanel>

      <FormulaCards id="color-formulas" title="Color formats" icon="palette" items={formulas} />
    </div>
  );
}
