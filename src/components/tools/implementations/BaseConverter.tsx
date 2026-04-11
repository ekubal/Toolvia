"use client";

import { useCallback, useMemo, useState } from "react";

type BaseKey = "binary" | "octal" | "decimal" | "hex";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";

const labelCls = "mb-1 block text-sm font-medium text-foreground";

const resultCls =
  "rounded-lg bg-accent-light px-3 py-2 font-mono text-sm font-bold text-accent";

const sectionCls = "rounded-lg border border-border p-4";

const bases: { key: BaseKey; label: string; radix: 2 | 8 | 10 | 16; id: string }[] = [
  { key: "binary", label: "Binary", radix: 2, id: "base-bin" },
  { key: "octal", label: "Octal", radix: 8, id: "base-oct" },
  { key: "decimal", label: "Decimal", radix: 10, id: "base-dec" },
  { key: "hex", label: "Hexadecimal", radix: 16, id: "base-hex" },
];

function validateBinary(s: string): boolean {
  if (s === "" || s === "-") return true;
  return /^-?[01]+$/.test(s);
}

function validateOctal(s: string): boolean {
  if (s === "" || s === "-") return true;
  return /^-?[0-7]+$/.test(s);
}

function validateDecimal(s: string): boolean {
  if (s === "" || s === "-") return true;
  return /^-?[0-9]+$/.test(s);
}

function validateHex(s: string): boolean {
  if (s === "" || s === "-") return true;
  return /^-?[0-9a-fA-F]+$/.test(s);
}

function validate(key: BaseKey, s: string): boolean {
  switch (key) {
    case "binary":
      return validateBinary(s);
    case "octal":
      return validateOctal(s);
    case "decimal":
      return validateDecimal(s);
    case "hex":
      return validateHex(s);
  }
}

function radixForKey(key: BaseKey): 2 | 8 | 10 | 16 {
  return key === "binary" ? 2 : key === "octal" ? 8 : key === "decimal" ? 10 : 16;
}

function parseToBigInt(key: BaseKey, s: string): bigint | null {
  if (s === "" || s === "-") return null;
  const base = radixForKey(key);
  const neg = s[0] === "-";
  const body = neg ? s.slice(1) : s;
  if (body === "") return null;
  let acc = BigInt(0);
  const b = BigInt(base);
  for (let i = 0; i < body.length; i++) {
    const d = parseInt(body[i]!, base);
    if (Number.isNaN(d)) return null;
    acc = acc * b + BigInt(d);
  }
  return neg ? -acc : acc;
}

function formatFromBigInt(n: bigint, radix: 2 | 8 | 10 | 16): string {
  return n.toString(radix);
}

type Fields = Record<BaseKey, string>;

function syncFromValue(key: BaseKey, value: string): Fields {
  const n = parseToBigInt(key, value);
  if (value === "" || n === null) {
    return { binary: "", octal: "", decimal: "", hex: "" };
  }
  return {
    binary: formatFromBigInt(n, 2),
    octal: formatFromBigInt(n, 8),
    decimal: formatFromBigInt(n, 10),
    hex: formatFromBigInt(n, 16),
  };
}

const CTRL = [
  "NUL",
  "SOH",
  "STX",
  "ETX",
  "EOT",
  "ENQ",
  "ACK",
  "BEL",
  "BS",
  "TAB",
  "LF",
  "VT",
  "FF",
  "CR",
  "SO",
  "SI",
  "DLE",
  "DC1",
  "DC2",
  "DC3",
  "DC4",
  "NAK",
  "SYN",
  "ETB",
  "CAN",
  "EM",
  "SUB",
  "ESC",
  "FS",
  "GS",
  "RS",
  "US",
] as const;

const asciiRows = Array.from({ length: 128 }, (_, d) => {
  const display = d < 32 ? CTRL[d]! : d === 127 ? "DEL" : String.fromCharCode(d);
  const bin = d.toString(2).padStart(7, "0");
  const hex = d.toString(16).toUpperCase().padStart(2, "0");
  return { d, hex, bin, display };
});

export default function BaseConverter() {
  const [active, setActive] = useState<BaseKey | null>(null);
  const [fields, setFields] = useState<Fields>({
    binary: "",
    octal: "",
    decimal: "",
    hex: "",
  });
  const [asciiFilter, setAsciiFilter] = useState("");

  const errors = useMemo(() => {
    const e: Partial<Record<BaseKey, string>> = {};
    (Object.keys(fields) as BaseKey[]).forEach((k) => {
      const v = fields[k];
      if (!validate(k, v)) {
        e[k] =
          k === "hex"
            ? "Invalid hexadecimal characters"
            : k === "binary"
              ? "Invalid binary characters"
              : k === "octal"
                ? "Invalid octal characters"
                : "Invalid decimal characters";
      } else if (v === "-") {
        e[k] = "Incomplete number";
      } else if (v !== "" && parseToBigInt(k, v) === null) {
        e[k] = "Value cannot be converted";
      }
    });
    return e;
  }, [fields]);

  const handleChange = useCallback((key: BaseKey, value: string) => {
    setActive(key);
    if (!validate(key, value)) {
      setFields((prev) => ({ ...prev, [key]: value }));
      return;
    }
    if (value === "") {
      setFields({ binary: "", octal: "", decimal: "", hex: "" });
      return;
    }
    if (value === "-") {
      setFields({ binary: "", octal: "", decimal: "", hex: "", [key]: "-" });
      return;
    }
    const n = parseToBigInt(key, value);
    if (n === null) {
      setFields((prev) => ({ ...prev, [key]: value }));
      return;
    }
    setFields(syncFromValue(key, value));
  }, []);

  const handleFocus = useCallback((key: BaseKey) => {
    setActive(key);
  }, []);

  const copy = useCallback((text: string) => {
    if (text) void navigator.clipboard.writeText(text);
  }, []);

  const filteredAscii = useMemo(() => {
    const q = asciiFilter.trim().toLowerCase();
    if (!q) return asciiRows;
    return asciiRows.filter((row) => {
      if (row.d.toString().includes(q)) return true;
      if (row.hex.toLowerCase().includes(q)) return true;
      if (row.bin.includes(q)) return true;
      if (row.display.toLowerCase().includes(q)) return true;
      return false;
    });
  }, [asciiFilter]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {bases.map(({ key, label, radix, id }) => {
          const raw = fields[key];
          const parsed = validate(key, raw) && raw !== "" && raw !== "-" ? parseToBigInt(key, raw) : null;
          const resultText = parsed !== null ? formatFromBigInt(parsed, radix) : "";

          return (
            <div
              key={key}
              className={`${sectionCls} ${active === key ? "ring-2 ring-accent/25" : ""}`}
              data-active={active === key ? "true" : undefined}
            >
              <label htmlFor={id} className={labelCls}>
                {label}
              </label>
              <input
                id={id}
                type="text"
                inputMode={key === "decimal" ? "numeric" : "text"}
                autoComplete="off"
                spellCheck={false}
                value={raw}
                onFocus={() => handleFocus(key)}
                onChange={(e) => handleChange(key, e.target.value)}
                className={inputCls}
                aria-invalid={errors[key] ? true : undefined}
                aria-describedby={errors[key] ? `${id}-err` : undefined}
              />
              {errors[key] && (
                <p id={`${id}-err`} className="mt-1 text-sm text-muted-foreground">
                  {errors[key]}
                </p>
              )}
              <div className="mt-2 flex items-stretch gap-2">
                <div className={`min-w-0 flex-1 ${resultCls}`}>
                  {resultText || (raw === "" ? "\u00a0" : "-")}
                </div>
                <button
                  type="button"
                  onClick={() => copy(resultText || (errors[key] ? "" : raw))}
                  className="shrink-0 rounded-lg border border-border bg-muted px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent-light hover:text-accent"
                >
                  Copy
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className={sectionCls}>
        <label htmlFor="ascii-filter" className={labelCls}>
          ASCII (0–127) - filter
        </label>
        <input
          id="ascii-filter"
          type="search"
          value={asciiFilter}
          onChange={(e) => setAsciiFilter(e.target.value)}
          placeholder="Search by decimal, hex, binary, or character…"
          className={inputCls}
        />
        <div className="mt-3 max-h-72 overflow-auto rounded-lg border border-border bg-card">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 bg-muted">
              <tr className="border-b border-border text-muted-foreground">
                <th className="px-2 py-1.5 font-medium">Dec</th>
                <th className="px-2 py-1.5 font-medium">Hex</th>
                <th className="px-2 py-1.5 font-mono font-medium">Binary</th>
                <th className="px-2 py-1.5 font-medium">Char</th>
              </tr>
            </thead>
            <tbody>
              {filteredAscii.map((row) => (
                <tr key={row.d} className="border-b border-border/60 text-foreground last:border-0">
                  <td className="px-2 py-1 font-mono tabular-nums">{row.d}</td>
                  <td className="px-2 py-1 font-mono">{row.hex}</td>
                  <td className="px-2 py-1 font-mono text-[11px]">{row.bin}</td>
                  <td className="px-2 py-1 font-mono">{row.display}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
