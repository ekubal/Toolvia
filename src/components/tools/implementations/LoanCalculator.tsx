"use client";

import { useMemo, useState } from "react";

type TermUnit = "years" | "months";

function fmtMoney(value: number) {
  return (
    "$" +
    value.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

function monthlyPayment(P: number, annualPct: number, n: number) {
  if (!Number.isFinite(P) || !Number.isFinite(annualPct) || !Number.isFinite(n) || P <= 0 || n <= 0) {
    return null;
  }
  const r = annualPct / 100 / 12;
  if (r === 0) {
    return P / n;
  }
  const pow = Math.pow(1 + r, n);
  return (P * r * pow) / (pow - 1);
}

function amortizationRows(P: number, annualPct: number, n: number, M: number) {
  const r = annualPct / 100 / 12;
  const rows: {
    month: number;
    payment: number;
    principal: number;
    interest: number;
    balance: number;
  }[] = [];
  let balance = P;
  for (let m = 1; m <= n; m++) {
    const interest = r === 0 ? 0 : balance * r;
    let principal = M - interest;
    if (principal > balance) {
      principal = balance;
    }
    balance = Math.max(0, balance - principal);
    rows.push({ month: m, payment: principal + interest, principal, interest, balance });
  }
  return rows;
}

export default function LoanCalculator() {
  const [amount, setAmount] = useState("");
  const [ratePct, setRatePct] = useState("");
  const [term, setTerm] = useState("");
  const [termUnit, setTermUnit] = useState<TermUnit>("years");
  const [showAllRows, setShowAllRows] = useState(false);

  const inputCls =
    "w-full rounded-lg border border-border bg-background p-2 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
  const labelCls = "mb-1 block text-sm font-medium text-foreground";
  const resultCls =
    "rounded-lg bg-accent-light px-3 py-2 font-mono text-sm font-bold text-accent";
  const sectionCls = "rounded-lg border border-border p-4";

  const P = parseFloat(amount);
  const annual = parseFloat(ratePct);
  const termVal = parseFloat(term);
  const n =
    termUnit === "years"
      ? Math.round(termVal * 12)
      : Math.round(termVal);

  const valid =
    amount.trim() !== "" &&
    ratePct.trim() !== "" &&
    term.trim() !== "" &&
    Number.isFinite(P) &&
    Number.isFinite(annual) &&
    Number.isFinite(termVal) &&
    P > 0 &&
    annual >= 0 &&
    termVal > 0 &&
    n > 0;

  const M = valid ? monthlyPayment(P, annual, n) : null;

  const rows = useMemo(() => {
    if (!valid || M === null) return [];
    return amortizationRows(P, annual, n, M);
  }, [valid, M, P, annual, n]);

  const totalPaid = valid && M !== null ? M * n : null;
  const totalInterest = valid && M !== null && totalPaid !== null ? totalPaid - P : null;

  const displayRows = showAllRows || rows.length <= 12 ? rows : rows.slice(0, 12);

  return (
    <div className="space-y-6">
      <div className={sectionCls}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="lc-amount" className={labelCls}>
              Loan amount
            </label>
            <input
              id="lc-amount"
              type="number"
              min={0}
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="300000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="lc-rate" className={labelCls}>
              Annual interest rate (%)
            </label>
            <input
              id="lc-rate"
              type="number"
              min={0}
              step="any"
              value={ratePct}
              onChange={(e) => setRatePct(e.target.value)}
              placeholder="6.5"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="lc-term" className={labelCls}>
              Loan term ({termUnit === "years" ? "years" : "months"})
            </label>
            <input
              id="lc-term"
              type="number"
              min={0}
              step="any"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder={termUnit === "years" ? "30" : "360"}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <span className={labelCls}>Term unit</span>
            <div className="flex flex-wrap gap-4 pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  type="radio"
                  name="lc-term-unit"
                  checked={termUnit === "years"}
                  onChange={() => {
                    setTermUnit("years");
                    setShowAllRows(false);
                  }}
                  className="border-border text-accent focus:ring-accent/20"
                />
                <span>Years</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  type="radio"
                  name="lc-term-unit"
                  checked={termUnit === "months"}
                  onChange={() => {
                    setTermUnit("months");
                    setShowAllRows(false);
                  }}
                  className="border-border text-accent focus:ring-accent/20"
                />
                <span>Months</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Results</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground">Monthly payment</p>
            <div className={resultCls}>{valid && M !== null ? fmtMoney(M) : "-"}</div>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground">Total payment</p>
            <div className={resultCls}>{valid && totalPaid !== null ? fmtMoney(totalPaid) : "-"}</div>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground">Total interest</p>
            <div className={resultCls}>
              {valid && totalInterest !== null ? fmtMoney(totalInterest) : "-"}
            </div>
          </div>
        </div>
      </div>

      <details className={sectionCls}>
        <summary className="cursor-pointer text-sm font-semibold text-foreground">
          Amortization schedule
        </summary>
        {!valid || rows.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">Enter valid loan details to see the schedule.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-lg border-collapse text-left text-sm text-foreground">
              <thead>
                <tr className="border-b border-border bg-muted">
                  <th scope="col" className="px-2 py-2 font-medium">
                    Month
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Payment
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Principal
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Interest
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayRows.map((row) => (
                  <tr key={row.month} className="border-b border-border font-mono">
                    <td className="px-2 py-2">{row.month}</td>
                    <td className="px-2 py-2">{fmtMoney(row.payment)}</td>
                    <td className="px-2 py-2">{fmtMoney(row.principal)}</td>
                    <td className="px-2 py-2">{fmtMoney(row.interest)}</td>
                    <td className="px-2 py-2">{fmtMoney(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length > 12 && (
              <button
                type="button"
                onClick={() => setShowAllRows((v) => !v)}
                className="mt-3 text-sm font-medium text-accent underline decoration-accent underline-offset-2 hover:text-foreground"
              >
                {showAllRows ? "Show first 12" : "Show all"}
              </button>
            )}
          </div>
        )}
      </details>
    </div>
  );
}
