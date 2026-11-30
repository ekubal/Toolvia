"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  ModeTabs,
  NumberField,
  chipCls,
  fieldLabelCls,
} from "@/components/tools/calculator-ui";

type Mode = "binary" | "decimal";

type Unit = { key: string; label: string; short: string; factor: number };

const binaryUnits: Unit[] = [
  { key: "b", label: "Bytes", short: "B", factor: 1 },
  { key: "kib", label: "Kibibytes", short: "KiB", factor: 1024 },
  { key: "mib", label: "Mebibytes", short: "MiB", factor: 1024 ** 2 },
  { key: "gib", label: "Gibibytes", short: "GiB", factor: 1024 ** 3 },
  { key: "tib", label: "Tebibytes", short: "TiB", factor: 1024 ** 4 },
  { key: "pib", label: "Pebibytes", short: "PiB", factor: 1024 ** 5 },
];

const decimalUnits: Unit[] = [
  { key: "b", label: "Bytes", short: "B", factor: 1 },
  { key: "kb", label: "Kilobytes", short: "KB", factor: 1000 },
  { key: "mb", label: "Megabytes", short: "MB", factor: 1000 ** 2 },
  { key: "gb", label: "Gigabytes", short: "GB", factor: 1000 ** 3 },
  { key: "tb", label: "Terabytes", short: "TB", factor: 1000 ** 4 },
  { key: "pb", label: "Petabytes", short: "PB", factor: 1000 ** 5 },
];

const modes: {
  id: Mode;
  label: string;
  icon: IconName;
  title: string;
  hint: string;
  units: Unit[];
  defaultFrom: string;
  defaults: string;
}[] = [
  {
    id: "binary",
    label: "Binary (1024)",
    icon: "binary",
    title: "Convert storage with binary units",
    hint: "IEC units: KiB, MiB, GiB — what OSes usually report.",
    units: binaryUnits,
    defaultFrom: "gib",
    defaults: "1",
  },
  {
    id: "decimal",
    label: "Decimal (1000)",
    icon: "hardDrive",
    title: "Convert storage with decimal units",
    hint: "SI units: KB, MB, GB — how drive makers often label capacity.",
    units: decimalUnits,
    defaultFrom: "gb",
    defaults: "1",
  },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "binary",
    title: "Binary (IEC)",
    formula: "1 KiB = 1024 B · 1 MiB = 1024² B",
    example: "1 GiB is 1,073,741,824 bytes — typical for RAM and most OS file sizes.",
  },
  {
    icon: "hardDrive",
    title: "Decimal (SI)",
    formula: "1 KB = 1000 B · 1 MB = 1000² B",
    example: "A “500 GB” hard drive is often 500 × 1000³ bytes ≈ 465 GiB in your OS.",
  },
  {
    icon: "arrowRightLeft",
    title: "Why the numbers differ",
    formula: "1 GB (SI) ≈ 0.931 GiB",
    example: "Same label “GB” can mean 1000³ or 1024³. Pick the mode that matches your source.",
  },
  {
    icon: "info",
    title: "Bits vs bytes",
    formula: "1 byte = 8 bits",
    example: "Network speeds are often in bits (Mbps). This tool converts bytes and byte-based storage units only.",
  },
];

const valueChips = [
  { label: "1", value: "1" },
  { label: "16", value: "16" },
  { label: "100", value: "100" },
  { label: "1024", value: "1024" },
];

function formatAmount(n: number): string {
  if (!Number.isFinite(n)) return "–";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e12 || (abs > 0 && abs < 1e-4)) {
    return n.toLocaleString("en-US", { maximumFractionDigits: 6, notation: "scientific" });
  }
  return n.toLocaleString("en-US", { maximumFractionDigits: 6 });
}

export default function DataStorageConverter() {
  const [mode, setMode] = useState<Mode>("binary");
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("gib");
  const [copied, setCopied] = useState<string | null>(null);

  const cfg = modes.find((m) => m.id === mode)!;
  const units = cfg.units;
  const fromUnit = units.find((u) => u.key === from) ?? units[0];
  const num = parseFloat(value);
  const ready = value.trim() !== "" && Number.isFinite(num);
  const bytes = ready ? num * fromUnit.factor : 0;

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
      <ModeTabs
        label="Unit system"
        modes={modes}
        active={mode}
        onChange={(id) => {
          const next = modes.find((m) => m.id === id)!;
          setMode(id);
          setFrom(next.defaultFrom);
          setValue(next.defaults);
        }}
      />

      <CalcPanel
        tabId={mode}
        icon={cfg.icon}
        title={cfg.title}
        hint={cfg.hint}
        actions={
          <IconButton
            icon="eraser"
            label="Clear value"
            onClick={() => setValue("")}
          />
        }
        result={
          <div aria-live="polite">
            {!ready ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Enter a value to see it in every unit.
              </p>
            ) : (
              <ul className="grid gap-3">
                {units.map((u) => {
                  const amount = bytes / u.factor;
                  const display = formatAmount(amount);
                  const copyText = `${display} ${u.short}`;
                  const done = copied === u.key;
                  const isSource = u.key === fromUnit.key;
                  return (
                    <li
                      key={u.key}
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
                          {u.label} ({u.short})
                          {isSource ? " · source" : ""}
                        </p>
                        <p
                          className={`mt-1 font-mono text-lg font-semibold break-all ${
                            isSource ? "text-panel-accent" : "text-foreground"
                          }`}
                        >
                          {display}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(u.key, copyText)}
                        aria-label={`Copy ${u.short}`}
                        title={done ? "Copied" : `Copy ${u.short}`}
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
        <NumberField
          id="storage-value"
          label="Value"
          value={value}
          onChange={setValue}
          placeholder="1"
          chips={valueChips}
        />
        <div>
          <p className={fieldLabelCls}>From unit</p>
          <div className="flex flex-wrap gap-2">
            {units.map((u) => (
              <button
                key={u.key}
                type="button"
                aria-pressed={from === u.key}
                onClick={() => setFrom(u.key)}
                className={chipCls(from === u.key)}
              >
                {u.short}
              </button>
            ))}
          </div>
        </div>
      </CalcPanel>

      <FormulaCards id="storage-formulas" title="Binary vs decimal" icon="hardDrive" items={formulas} />
    </div>
  );
}
