"use client";

import { useMemo, useState } from "react";

type GradientType = "linear" | "radial";

interface ColorStop {
  color: string;
  position: number;
}

const LINEAR_DIRECTIONS: { value: string; label: string }[] = [
  { value: "to right", label: "To right" },
  { value: "to left", label: "To left" },
  { value: "to bottom", label: "To bottom" },
  { value: "to top", label: "To top" },
  { value: "to bottom right", label: "To bottom right" },
  { value: "to bottom left", label: "To bottom left" },
  { value: "to top right", label: "To top right" },
  { value: "to top left", label: "To top left" },
];

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function gradientToTailwindArbitrary(gradient: string) {
  return gradient.replace(/\s+/g, "_");
}

export default function CssGradientGenerator() {
  const inputCls =
    "w-full rounded-lg border border-gray-300 p-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none";
  const labelCls = "mb-1 block text-sm font-medium text-gray-700";
  const btnPrimary =
    "rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700";
  const btnSecondary =
    "rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50";
  const section = "rounded-lg border border-gray-200 p-4";

  const [gradientType, setGradientType] = useState<GradientType>("linear");
  const [linearDirection, setLinearDirection] = useState("to right");
  const [stops, setStops] = useState<ColorStop[]>([
    { color: "#6366f1", position: 0 },
    { color: "#a855f7", position: 100 },
  ]);
  const [copyLabel, setCopyLabel] = useState("Copy CSS");

  const sortedStops = useMemo(
    () => [...stops].sort((a, b) => a.position - b.position),
    [stops],
  );

  const gradientValue = useMemo(() => {
    const stopStr = sortedStops.map((s) => `${s.color} ${clamp(s.position, 0, 100)}%`).join(", ");
    if (gradientType === "linear") {
      return `linear-gradient(${linearDirection}, ${stopStr})`;
    }
    return `radial-gradient(circle, ${stopStr})`;
  }, [gradientType, linearDirection, sortedStops]);

  const cssBlock = `.gradient {\n  background: ${gradientValue};\n}`;

  const tailwindHint = `bg-[${gradientToTailwindArbitrary(gradientValue)}]`;

  const updateStop = (index: number, patch: Partial<ColorStop>) => {
    setStops((prev) =>
      prev.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    );
  };

  const addStop = () => {
    if (stops.length >= 5) return;
    const positions = stops.map((s) => clamp(s.position, 0, 100));
    const lo = Math.min(...positions);
    const hi = Math.max(...positions);
    const mid = lo < hi ? Math.round((lo + hi) / 2) : 50;
    setStops((prev) => [...prev, { color: "#ec4899", position: clamp(mid, 0, 100) }]);
  };

  const removeStop = (index: number) => {
    if (stops.length <= 2) return;
    setStops((prev) => prev.filter((_, i) => i !== index));
  };

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(cssBlock);
      setCopyLabel("Copied!");
      setTimeout(() => setCopyLabel("Copy CSS"), 2000);
    } catch {
      setCopyLabel("Copy failed");
      setTimeout(() => setCopyLabel("Copy CSS"), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className={section}>
        <p className="mb-1 text-sm font-medium text-gray-700">Preview</p>
        <div
          className="h-40 w-full rounded-lg border border-gray-200"
          style={{ background: gradientValue }}
          role="img"
          aria-label="Gradient preview"
        />
      </div>

      <div className={section}>
        <fieldset>
          <legend className={labelCls}>Gradient type</legend>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <input
                id="gradient-type-linear"
                type="radio"
                name="gradient-type"
                checked={gradientType === "linear"}
                onChange={() => setGradientType("linear")}
                className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-200"
              />
              <label htmlFor="gradient-type-linear" className="text-sm text-gray-700">
                Linear
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="gradient-type-radial"
                type="radio"
                name="gradient-type"
                checked={gradientType === "radial"}
                onChange={() => setGradientType("radial")}
                className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-200"
              />
              <label htmlFor="gradient-type-radial" className="text-sm text-gray-700">
                Radial
              </label>
            </div>
          </div>
        </fieldset>

        {gradientType === "linear" && (
          <div className="mt-4">
            <label htmlFor="gradient-linear-direction" className={labelCls}>
              Direction
            </label>
            <select
              id="gradient-linear-direction"
              className={inputCls}
              value={linearDirection}
              onChange={(e) => setLinearDirection(e.target.value)}
            >
              {LINEAR_DIRECTIONS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className={section}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-gray-700">Color stops</span>
          <button type="button" className={btnSecondary} onClick={addStop} disabled={stops.length >= 5}>
            Add stop
          </button>
        </div>
        <div className="space-y-3">
          {stops.map((stop, index) => (
            <div
              key={index}
              className="flex flex-wrap items-end gap-3 rounded-lg border border-gray-100 bg-gray-50/80 p-3"
            >
              <div className="min-w-20">
                <label htmlFor={`gradient-stop-${index}-color`} className={labelCls}>
                  Color
                </label>
                <input
                  id={`gradient-stop-${index}-color`}
                  type="color"
                  value={stop.color}
                  onChange={(e) => updateStop(index, { color: e.target.value })}
                  className="h-10 w-full min-w-16 cursor-pointer rounded-lg border border-gray-300 bg-white p-1 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  aria-label={`Color stop ${index + 1}`}
                />
              </div>
              <div className="min-w-24 flex-1">
                <label htmlFor={`gradient-stop-${index}-position`} className={labelCls}>
                  Position (%)
                </label>
                <input
                  id={`gradient-stop-${index}-position`}
                  type="number"
                  min={0}
                  max={100}
                  className={inputCls}
                  value={stop.position}
                  onChange={(e) =>
                    updateStop(index, {
                      position: clamp(parseInt(e.target.value, 10) || 0, 0, 100),
                    })
                  }
                />
              </div>
              <button
                type="button"
                className={btnSecondary}
                onClick={() => removeStop(index)}
                disabled={stops.length <= 2}
                aria-label={`Remove color stop ${index + 1}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className={section}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p id="gradient-css-heading" className={labelCls}>
            Generated CSS
          </p>
          <button type="button" id="gradient-copy-css" className={btnPrimary} onClick={copyCss}>
            {copyLabel}
          </button>
        </div>
        <code
          aria-labelledby="gradient-css-heading"
          className="block max-h-48 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-800"
        >
          {cssBlock}
        </code>
        <p className="mt-3 text-xs text-gray-600">
          Tailwind arbitrary value (v3+):{" "}
          <code className="break-all rounded bg-gray-100 px-1 py-0.5 font-mono text-[11px] text-gray-800">
            {tailwindHint}
          </code>
        </p>
      </div>
    </div>
  );
}
