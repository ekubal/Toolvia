"use client";

import { useState } from "react";

const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const cardCls = "rounded-lg border border-border p-4";
const h3Cls = "text-sm font-semibold text-foreground/80";
const btnPrimary =
  "rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors";
const btnGrid =
  "rounded-lg border border-border bg-background px-2 py-2 text-sm font-medium text-foreground hover:bg-accent/10 transition-colors";

type BinOp = "+" | "-" | "*" | "/" | "^";

function parseDisplay(s: string): number {
  if (s === "" || s === "-" || s === ".") return NaN;
  return Number(s);
}

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return "Error";
  if (Math.abs(n) > 1e15 || (Math.abs(n) < 1e-10 && n !== 0)) return n.toExponential(8);
  const rounded = Math.round(n * 1e12) / 1e12;
  return String(rounded);
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) return NaN;
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function computeBinary(a: number, b: number, op: BinOp): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? NaN : a / b;
    case "^":
      return Math.pow(a, b);
    default:
      return b;
  }
}

export default function ScientificCalculator() {
  const [display, setDisplay] = useState("0");
  const [stored, setStored] = useState<number | null>(null);
  const [pendingOp, setPendingOp] = useState<BinOp | null>(null);
  const [fresh, setFresh] = useState(true);
  const [expression, setExpression] = useState("");

  const appendDigit = (d: string) => {
    setDisplay((prev) => {
      if (fresh) {
        setFresh(false);
        return d === "." ? "0." : d;
      }
      if (d === "." && prev.includes(".")) return prev;
      if (prev === "0" && d !== ".") return d;
      return prev + d;
    });
  };

  const clearAll = () => {
    setDisplay("0");
    setStored(null);
    setPendingOp(null);
    setFresh(true);
    setExpression("");
  };

  const clearEntry = () => {
    setDisplay("0");
    setFresh(true);
  };

  const applyUnary = (fn: (x: number) => number, label: string) => {
    const x = parseDisplay(display);
    if (Number.isNaN(x)) return;
    const y = fn(x);
    setExpression(`${label}(${x})`);
    setDisplay(formatNum(y));
    setFresh(true);
    setStored(null);
    setPendingOp(null);
  };

  const insertConst = (v: number, name: string) => {
    setExpression(name);
    setDisplay(formatNum(v));
    setFresh(true);
  };

  const negate = () => {
    setDisplay((prev) => {
      if (prev.startsWith("-")) return prev.slice(1) || "0";
      if (prev === "0") return prev;
      return "-" + prev;
    });
  };

  const pressOp = (op: BinOp) => {
    const x = parseDisplay(display);
    if (Number.isNaN(x)) return;
    if (stored !== null && pendingOp !== null && !fresh) {
      const res = computeBinary(stored, x, pendingOp);
      if (!Number.isFinite(res)) {
        setDisplay("Error");
        setStored(null);
        setPendingOp(null);
        setFresh(true);
        setExpression("");
        return;
      }
      setStored(res);
      setDisplay(formatNum(res));
      setExpression(`${formatNum(res)} ${op}`);
    } else {
      setStored(x);
      setExpression(`${x} ${op}`);
    }
    setPendingOp(op);
    setFresh(true);
  };

  const equals = () => {
    if (pendingOp === null || stored === null) return;
    const x = parseDisplay(display);
    if (Number.isNaN(x)) return;
    setExpression(`${stored} ${pendingOp} ${x} =`);
    const res = computeBinary(stored, x, pendingOp);
    if (!Number.isFinite(res)) {
      setDisplay("Error");
      setStored(null);
      setPendingOp(null);
      setFresh(true);
      return;
    }
    setDisplay(formatNum(res));
    setStored(null);
    setPendingOp(null);
    setFresh(true);
  };

  const fact = () => {
    const x = parseDisplay(display);
    const y = factorial(x);
    setExpression(`${x}!`);
    setDisplay(Number.isFinite(y) ? formatNum(y) : "Error");
    setFresh(true);
    setStored(null);
    setPendingOp(null);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <p className={labelCls}>Expression</p>
        <p className="min-h-5 font-mono text-xs text-foreground/60">{expression || " "}</p>
        <p className={labelCls + " mt-2"} id="sci-calc-display-label">
          Result
        </p>
        <div id="sci-calc-display" className={resultCls} aria-labelledby="sci-calc-display-label">
          {display}
        </div>
        <p className="mt-2 text-xs text-foreground/50">Angles for sin, cos, tan are in radians.</p>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {(["sin", "cos", "tan"] as const).map((fn) => (
          <button
            key={fn}
            type="button"
            className={btnGrid}
            onClick={() => {
              const map = { sin: Math.sin, cos: Math.cos, tan: Math.tan } as const;
              applyUnary(map[fn], fn);
            }}
          >
            {fn}
          </button>
        ))}
        <button type="button" className={btnGrid} onClick={() => applyUnary(Math.log10, "log")}>
          log
        </button>
        <button type="button" className={btnGrid} onClick={() => applyUnary(Math.log, "ln")}>
          ln
        </button>

        <button type="button" className={btnGrid} onClick={() => applyUnary(Math.sqrt, "sqrt")}>
          sqrt
        </button>
        <button type="button" className={btnGrid} onClick={() => insertConst(Math.PI, "pi")}>
          pi
        </button>
        <button type="button" className={btnGrid} onClick={() => insertConst(Math.E, "e")}>
          e
        </button>
        <button type="button" className={btnGrid} onClick={fact}>
          n!
        </button>
        <button type="button" className={btnGrid} onClick={() => pressOp("^")}>
          x^y
        </button>

        <button type="button" className={btnGrid} onClick={clearAll}>
          AC
        </button>
        <button type="button" className={btnGrid} onClick={clearEntry}>
          CE
        </button>
        <button type="button" className={btnGrid} onClick={negate}>
          +/-
        </button>
        <button type="button" className={btnGrid} onClick={() => pressOp("/")}>
          /
        </button>
        <button type="button" className={btnGrid} onClick={() => pressOp("*")}>
          *
        </button>

        <div className="col-span-5 grid grid-cols-4 gap-2 border-t border-border pt-3">
          {(
            [
              ["7", "8", "9", "/"],
              ["4", "5", "6", "*"],
              ["1", "2", "3", "-"],
            ] as const
          ).flatMap((row, ri) =>
            row.map((cell, ci) => (
              <button
                key={`${ri}-${ci}-${cell}`}
                type="button"
                className={btnGrid}
                onClick={() => {
                  if ("+-*/".includes(cell)) pressOp(cell as BinOp);
                  else appendDigit(cell);
                }}
              >
                {cell}
              </button>
            ))
          )}
          <button type="button" className={btnGrid} onClick={() => appendDigit("0")}>
            0
          </button>
          <button type="button" className={btnGrid} onClick={() => appendDigit(".")}>
            .
          </button>
          <button type="button" className={btnPrimary} onClick={equals}>
            =
          </button>
          <button type="button" className={btnGrid} onClick={() => pressOp("+")}>
            +
          </button>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Notes</h3>
        <p className="text-sm text-foreground/70">
          Binary ops chain with the value shown when you tap the next operator or equals. log is base 10.
        </p>
      </div>
    </div>
  );
}
