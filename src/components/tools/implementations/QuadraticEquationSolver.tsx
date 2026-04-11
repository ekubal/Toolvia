"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";
const cardCls = "rounded-lg border border-border p-4";
const h3Cls = "text-sm font-semibold text-foreground/80";

function fmt(x: number) {
  const r = Math.round(x * 1e9) / 1e9;
  if (Object.is(r, -0)) return "0";
  return String(r);
}

export default function QuadraticEquationSolver() {
  const [aStr, setAStr] = useState("1");
  const [bStr, setBStr] = useState("-3");
  const [cStr, setCStr] = useState("2");

  const a = Number(aStr);
  const b = Number(bStr);
  const c = Number(cStr);

  const solution =
    !Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) ? (
      <p className="text-sm text-foreground/70">Enter real numbers for a, b, and c.</p>
    ) : a === 0 && b === 0 ? (
      <p className="text-sm text-foreground/70">Not an equation in x: a and b are both zero.</p>
    ) : a === 0 ? (
      <dl className="space-y-3">
        <div>
          <dt className={labelCls}>Type</dt>
          <dd className={resultCls}>
            Linear: {fmt(b)}x + {fmt(c)} = 0
          </dd>
        </div>
        <div>
          <dt className={labelCls}>Root</dt>
          <dd className={resultCls}>x = {fmt(-c / b)}</dd>
        </div>
      </dl>
    ) : (() => {
        const D = b * b - 4 * a * c;
        const axis = -b / (2 * a);
        const h = axis;
        const k = a * h * h + b * h + c;
        const twoA = 2 * a;
        let rootsEl;
        if (D > 0) {
          const s = Math.sqrt(D);
          const x1 = (-b + s) / twoA;
          const x2 = (-b - s) / twoA;
          rootsEl = (
            <p>
              Two real roots: x1 = {fmt(x1)}, x2 = {fmt(x2)}
            </p>
          );
        } else if (D === 0) {
          const x = -b / twoA;
          rootsEl = <p>One real root (repeated): x = {fmt(x)}</p>;
        } else {
          const re = -b / twoA;
          const im = Math.sqrt(-D) / twoA;
          rootsEl = (
            <p>
              Complex roots: x = {fmt(re)} + {fmt(im)}i and x = {fmt(re)} - {fmt(im)}i
            </p>
          );
        }
        return (
          <dl className="space-y-3 text-sm text-foreground/80">
            <div>
              <dt className={labelCls}>Discriminant (b^2 - 4ac)</dt>
              <dd className={resultCls}>{fmt(D)}</dd>
            </div>
            <div>
              <dt className={labelCls}>Roots</dt>
              <dd className={resultCls}>{rootsEl}</dd>
            </div>
            <div>
              <dt className={labelCls}>Vertex (h, k)</dt>
              <dd className={resultCls}>
                ({fmt(h)}, {fmt(k)})
              </dd>
            </div>
            <div>
              <dt className={labelCls}>Axis of symmetry</dt>
              <dd className={resultCls}>x = {fmt(axis)}</dd>
            </div>
          </dl>
        );
      })();

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className={h3Cls}>Coefficients (ax^2 + bx + c = 0)</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelCls} htmlFor="quad-a">
              a
            </label>
            <input id="quad-a" className={inputCls} value={aStr} onChange={(e) => setAStr(e.target.value)} inputMode="decimal" />
          </div>
          <div>
            <label className={labelCls} htmlFor="quad-b">
              b
            </label>
            <input id="quad-b" className={inputCls} value={bStr} onChange={(e) => setBStr(e.target.value)} inputMode="decimal" />
          </div>
          <div>
            <label className={labelCls} htmlFor="quad-c">
              c
            </label>
            <input id="quad-c" className={inputCls} value={cStr} onChange={(e) => setCStr(e.target.value)} inputMode="decimal" />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Solution</h3>
        {solution}
      </div>
    </div>
  );
}
