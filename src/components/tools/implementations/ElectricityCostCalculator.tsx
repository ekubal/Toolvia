"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

export default function ElectricityCostCalculator() {
  const [watts, setWatts] = useState("100");
  const [hoursPerDay, setHoursPerDay] = useState("8");
  const [priceKwh, setPriceKwh] = useState("0.16");

  const w = parseFloat(watts);
  const h = parseFloat(hoursPerDay);
  const price = parseFloat(priceKwh);

  const valid =
    watts.trim() !== "" &&
    hoursPerDay.trim() !== "" &&
    priceKwh.trim() !== "" &&
    !Number.isNaN(w) &&
    !Number.isNaN(h) &&
    !Number.isNaN(price) &&
    w >= 0 &&
    h >= 0 &&
    price >= 0;

  const kwhPerDay = valid ? (w * h) / 1000 : 0;
  const dailyCost = valid ? kwhPerDay * price : 0;
  const weeklyKwh = kwhPerDay * 7;
  const weeklyCost = dailyCost * 7;
  const monthlyKwh = kwhPerDay * 30;
  const monthlyCost = dailyCost * 30;
  const yearlyKwh = kwhPerDay * 365;
  const yearlyCost = dailyCost * 365;

  const fmtCost = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtKwh = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 3 });

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Device and rates</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="elec-watts" className={labelCls}>
              Power draw (watts)
            </label>
            <input id="elec-watts" type="number" min={0} step="any" value={watts} onChange={(e) => setWatts(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label htmlFor="elec-hours" className={labelCls}>
              Hours of use per day
            </label>
            <input
              id="elec-hours"
              type="number"
              min={0}
              step="any"
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="elec-price" className={labelCls}>
              Electricity price (per kWh)
            </label>
            <input id="elec-price" type="number" min={0} step="any" value={priceKwh} onChange={(e) => setPriceKwh(e.target.value)} className={inputCls} />
          </div>
        </div>
        <p className="mt-3 text-xs text-foreground/60">Cost is your local currency per kWh times kWh (same number no matter which currency you use).</p>
      </div>

      {valid ? (
        <div className={cardCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Energy and cost</h3>
          <div className="mb-4">
            <p className="mb-1 text-sm font-medium text-foreground/70">Average daily energy</p>
            <div className={resultCls}>{fmtKwh(kwhPerDay)} kWh</div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border p-3">
              <div className="text-xs font-medium text-foreground/70">Daily</div>
              <div className="mt-1 font-mono text-sm text-foreground">{fmtKwh(kwhPerDay)} kWh</div>
              <div className={resultCls + " mt-2"}>{fmtCost(dailyCost)}</div>
            </div>
            <div className="rounded-lg border border-border p-3">
              <div className="text-xs font-medium text-foreground/70">Weekly (7 days)</div>
              <div className="mt-1 font-mono text-sm text-foreground">{fmtKwh(weeklyKwh)} kWh</div>
              <div className={resultCls + " mt-2"}>{fmtCost(weeklyCost)}</div>
            </div>
            <div className="rounded-lg border border-border p-3">
              <div className="text-xs font-medium text-foreground/70">Monthly (30 days)</div>
              <div className="mt-1 font-mono text-sm text-foreground">{fmtKwh(monthlyKwh)} kWh</div>
              <div className={resultCls + " mt-2"}>{fmtCost(monthlyCost)}</div>
            </div>
            <div className="rounded-lg border border-border p-3">
              <div className="text-xs font-medium text-foreground/70">Yearly (365 days)</div>
              <div className="mt-1 font-mono text-sm text-foreground">{fmtKwh(yearlyKwh)} kWh</div>
              <div className={resultCls + " mt-2"}>{fmtCost(yearlyCost)}</div>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-foreground/60">Enter non-negative wattage, hours, and price.</p>
      )}
    </div>
  );
}
