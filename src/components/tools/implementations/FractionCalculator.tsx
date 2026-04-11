"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const cardCls = "rounded-lg border border-border p-4";
const h3Cls = "text-sm font-semibold text-foreground/80";
const btnPrimary =
  "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors";
const btnToggle =
  "rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent/10 transition-colors";

type Op = "add" | "sub" | "mul" | "div";

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function simplify(num: number, den: number): { num: number; den: number } {
  if (den === 0) return { num: NaN, den: NaN };
  let n = Math.trunc(num);
  let d = Math.trunc(den);
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return { num: n / g, den: d / g };
}

function parseFrac(nStr: string, dStr: string): { num: number; den: number } | null {
  const n = Number(nStr);
  const d = Number(dStr);
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return null;
  return { num: n, den: d };
}

function apply(op: Op, a: { num: number; den: number }, b: { num: number; den: number }) {
  switch (op) {
    case "add":
      return simplify(a.num * b.den + b.num * a.den, a.den * b.den);
    case "sub":
      return simplify(a.num * b.den - b.num * a.den, a.den * b.den);
    case "mul":
      return simplify(a.num * b.num, a.den * b.den);
    case "div":
      return simplify(a.num * b.den, a.den * b.num);
    default:
      return simplify(NaN, 1);
  }
}

export default function FractionCalculator() {
  const [n1, setN1] = useState("1");
  const [d1, setD1] = useState("2");
  const [n2, setN2] = useState("1");
  const [d2, setD2] = useState("4");
  const [op, setOp] = useState<Op>("add");

  const f1 = parseFrac(n1, d1);
  const f2 = parseFrac(n2, d2);
  const res = f1 && f2 ? apply(op, f1, f2) : null;
  const dec = res && res.den !== 0 ? res.num / res.den : null;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className={h3Cls}>Fraction A</h3>
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-24">
            <label className={labelCls} htmlFor="fa-n">
              Numerator
            </label>
            <input id="fa-n" className={inputCls} value={n1} onChange={(e) => setN1(e.target.value)} inputMode="numeric" />
          </div>
          <div className="pb-2 text-foreground/50">/</div>
          <div className="w-24">
            <label className={labelCls} htmlFor="fa-d">
              Denominator
            </label>
            <input id="fa-d" className={inputCls} value={d1} onChange={(e) => setD1(e.target.value)} inputMode="numeric" />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Fraction B</h3>
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-24">
            <label className={labelCls} htmlFor="fb-n">
              Numerator
            </label>
            <input id="fb-n" className={inputCls} value={n2} onChange={(e) => setN2(e.target.value)} inputMode="numeric" />
          </div>
          <div className="pb-2 text-foreground/50">/</div>
          <div className="w-24">
            <label className={labelCls} htmlFor="fb-d">
              Denominator
            </label>
            <input id="fb-d" className={inputCls} value={d2} onChange={(e) => setD2(e.target.value)} inputMode="numeric" />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Operation</h3>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["add", "A + B"],
              ["sub", "A - B"],
              ["mul", "A * B"],
              ["div", "A / B"],
            ] as const
          ).map(([key, label]) => (
            <button key={key} type="button" className={op === key ? btnPrimary : btnToggle} onClick={() => setOp(key)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Result</h3>
        {!f1 || !f2 ? (
          <p className="text-sm text-foreground/70">Use integers only. Denominators must not be zero.</p>
        ) : res && res.den === 0 ? (
          <p className="text-sm text-foreground/70">Division produced an invalid fraction.</p>
        ) : (
          <dl className="space-y-3">
            <div>
              <dt className={labelCls}>Simplified fraction</dt>
              <dd className={resultCls}>
                {res!.num} / {res!.den}
              </dd>
            </div>
            <div>
              <dt className={labelCls}>Decimal</dt>
              <dd className={resultCls}>{dec !== null && Number.isFinite(dec) ? String(Math.round(dec * 1e12) / 1e12) : "n/a"}</dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
