"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground/70";
const cardCls = "rounded-lg border border-border p-4";
const resultCls =
  "rounded-lg bg-accent/10 px-3 py-2 font-mono text-sm font-bold text-accent";

export default function FuelCostCalculator() {
  const [unitSystem, setUnitSystem] = useState<"us" | "metric">("us");
  const [distanceUs, setDistanceUs] = useState("300");
  const [mpg, setMpg] = useState("30");
  const [pricePerGallon, setPricePerGallon] = useState("3.5");
  const [distanceKm, setDistanceKm] = useState("500");
  const [efficiencyMode, setEfficiencyMode] = useState<"l100" | "kmpl">("l100");
  const [lPer100, setLPer100] = useState("7");
  const [kmPerL, setKmPerL] = useState("14");
  const [pricePerLiter, setPricePerLiter] = useState("1.6");

  let fuelAmount = "";
  let totalCost = "";
  let fuelLabel = "";

  if (unitSystem === "us") {
    const d = parseFloat(distanceUs);
    const m = parseFloat(mpg);
    const p = parseFloat(pricePerGallon);
    if (!Number.isNaN(d) && !Number.isNaN(m) && !Number.isNaN(p) && m > 0 && distanceUs.trim() !== "") {
      const gallons = d / m;
      fuelAmount = gallons.toLocaleString(undefined, { maximumFractionDigits: 3 });
      fuelLabel = "Gallons of fuel";
      totalCost = (gallons * p).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  } else {
    const d = parseFloat(distanceKm);
    const p = parseFloat(pricePerLiter);
    let liters = NaN;
    if (efficiencyMode === "l100") {
      const l100 = parseFloat(lPer100);
      if (!Number.isNaN(d) && !Number.isNaN(l100) && distanceKm.trim() !== "") {
        liters = (d * l100) / 100;
      }
    } else {
      const kpl = parseFloat(kmPerL);
      if (!Number.isNaN(d) && !Number.isNaN(kpl) && kpl > 0 && distanceKm.trim() !== "") {
        liters = d / kpl;
      }
    }
    if (!Number.isNaN(liters) && !Number.isNaN(p)) {
      fuelAmount = liters.toLocaleString(undefined, { maximumFractionDigits: 3 });
      fuelLabel = "Liters of fuel";
      totalCost = (liters * p).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  }

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Units</h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUnitSystem("us")}
            className={`rounded-lg border border-border px-3 py-1.5 text-sm ${unitSystem === "us" ? "bg-accent text-white" : "bg-background text-foreground"}`}
          >
            US (miles, mpg, per gallon)
          </button>
          <button
            type="button"
            onClick={() => setUnitSystem("metric")}
            className={`rounded-lg border border-border px-3 py-1.5 text-sm ${unitSystem === "metric" ? "bg-accent text-white" : "bg-background text-foreground"}`}
          >
            Metric (km, liters, per liter)
          </button>
        </div>
      </div>

      {unitSystem === "us" ? (
        <div className={cardCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Trip inputs</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="fuel-dist-us" className={labelCls}>
                Distance (miles)
              </label>
              <input id="fuel-dist-us" type="number" min={0} step="any" value={distanceUs} onChange={(e) => setDistanceUs(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="fuel-mpg" className={labelCls}>
                Fuel efficiency (mpg)
              </label>
              <input id="fuel-mpg" type="number" min={0} step="any" value={mpg} onChange={(e) => setMpg(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="fuel-price-gal" className={labelCls}>
                Fuel price (per gallon)
              </label>
              <input
                id="fuel-price-gal"
                type="number"
                min={0}
                step="any"
                value={pricePerGallon}
                onChange={(e) => setPricePerGallon(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className={cardCls}>
          <h3 className="mb-3 text-sm font-semibold text-foreground/80">Trip inputs</h3>
          <div className="mb-4">
            <label htmlFor="fuel-dist-km" className={labelCls}>
              Distance (km)
            </label>
            <input id="fuel-dist-km" type="number" min={0} step="any" value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} className={inputCls} />
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setEfficiencyMode("l100")}
              className={`rounded-lg border border-border px-3 py-1.5 text-sm ${efficiencyMode === "l100" ? "bg-accent text-white" : "bg-background text-foreground"}`}
            >
              L / 100 km
            </button>
            <button
              type="button"
              onClick={() => setEfficiencyMode("kmpl")}
              className={`rounded-lg border border-border px-3 py-1.5 text-sm ${efficiencyMode === "kmpl" ? "bg-accent text-white" : "bg-background text-foreground"}`}
            >
              km / L
            </button>
          </div>
          {efficiencyMode === "l100" ? (
            <div>
              <label htmlFor="fuel-l100" className={labelCls}>
                Consumption (L per 100 km)
              </label>
              <input id="fuel-l100" type="number" min={0} step="any" value={lPer100} onChange={(e) => setLPer100(e.target.value)} className={inputCls} />
            </div>
          ) : (
            <div>
              <label htmlFor="fuel-kmpl" className={labelCls}>
                Efficiency (km per liter)
              </label>
              <input id="fuel-kmpl" type="number" min={0} step="any" value={kmPerL} onChange={(e) => setKmPerL(e.target.value)} className={inputCls} />
            </div>
          )}
          <div className="mt-4">
            <label htmlFor="fuel-price-l" className={labelCls}>
              Fuel price (per liter)
            </label>
            <input id="fuel-price-l" type="number" min={0} step="any" value={pricePerLiter} onChange={(e) => setPricePerLiter(e.target.value)} className={inputCls} />
          </div>
        </div>
      )}

      <div className={cardCls}>
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Results</h3>
        {fuelAmount ? (
          <div className="space-y-3">
            <div>
              <p className="mb-1 text-sm font-medium text-foreground/70">{fuelLabel}</p>
              <div className={resultCls}>{fuelAmount}</div>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium text-foreground/70">Total fuel cost</p>
              <div className={resultCls}>{totalCost}</div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-foreground/60">Enter valid positive numbers (mpg or km per L must be above zero).</p>
        )}
      </div>
    </div>
  );
}
