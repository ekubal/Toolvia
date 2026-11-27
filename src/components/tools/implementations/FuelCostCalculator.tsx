"use client";

import { useState } from "react";
import type { IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  ModeTabs,
  NumberField,
  ResultPanel,
  type CalcResult,
} from "@/components/tools/calculator-ui";

type Mode = "us" | "l100" | "kmpl";

type Field = { label: string; ph: string; chips: number[]; chipSuffix?: string; chipPrefix?: string };

const modes: {
  id: Mode;
  label: string;
  icon: IconName;
  title: string;
  hint: string;
  distance: Field;
  efficiency: Field;
  price: Field;
  defaults: [string, string, string];
}[] = [
  {
    id: "us",
    label: "US (mpg)",
    icon: "fuel",
    title: "How much will my trip cost in gas?",
    hint: "Miles, miles per gallon and price per gallon.",
    defaults: ["300", "30", "3.5"],
    distance: { label: "Distance (miles)", ph: "300", chips: [50, 100, 300, 500], chipSuffix: " mi" },
    efficiency: { label: "Fuel efficiency (mpg)", ph: "30", chips: [20, 25, 30, 40], chipSuffix: " mpg" },
    price: { label: "Fuel price (per gallon)", ph: "3.5", chips: [3, 3.5, 4, 4.5], chipPrefix: "$" },
  },
  {
    id: "l100",
    label: "Metric (L/100 km)",
    icon: "gauge",
    title: "How much fuel and money will my trip take?",
    hint: "Kilometers, liters per 100 km and price per liter.",
    defaults: ["500", "7", "1.6"],
    distance: { label: "Distance (km)", ph: "500", chips: [100, 250, 500, 1000], chipSuffix: " km" },
    efficiency: { label: "Consumption (L per 100 km)", ph: "7", chips: [5, 6, 7, 9], chipSuffix: " L" },
    price: { label: "Fuel price (per liter)", ph: "1.6", chips: [1.5, 1.6, 1.8, 2] },
  },
  {
    id: "kmpl",
    label: "Metric (km/L)",
    icon: "route",
    title: "How much fuel and money will my trip take?",
    hint: "Kilometers, km per liter and price per liter.",
    defaults: ["500", "14", "1.6"],
    distance: { label: "Distance (km)", ph: "500", chips: [100, 250, 500, 1000], chipSuffix: " km" },
    efficiency: { label: "Efficiency (km per liter)", ph: "14", chips: [10, 12, 15, 20], chipSuffix: " km/L" },
    price: { label: "Fuel price (per liter)", ph: "1.6", chips: [1.5, 1.6, 1.8, 2] },
  },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "fuel",
    title: "Gallons needed (US)",
    formula: "gallons = miles ÷ mpg",
    example: "A 300-mile trip at 30 mpg uses 10 gallons; at $3.50 that's $35.",
  },
  {
    icon: "gauge",
    title: "Liters needed (L/100 km)",
    formula: "liters = km × L/100 km ÷ 100",
    example: "500 km at 7 L/100 km uses 35 liters; at 1.60 per liter that's 56.00.",
  },
  {
    icon: "route",
    title: "Liters needed (km/L)",
    formula: "liters = km ÷ km per liter",
    example: "500 km at 14 km/L uses about 35.71 liters.",
  },
  {
    icon: "tag",
    title: "Trip cost",
    formula: "cost = fuel needed × price per unit",
    example: "10 gallons at $3.50 per gallon costs $35.00.",
  },
  {
    icon: "trendingUp",
    title: "Cost per distance",
    formula: "cost per mile = price ÷ mpg",
    example: "At $3.50 per gallon and 30 mpg, each mile costs about $0.12.",
  },
];

const fmt = (n: number, digits = 2) => n.toLocaleString("en-US", { maximumFractionDigits: digits });
const fixed2 = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function compute(mode: Mode, distance: number, efficiency: number, price: number): CalcResult {
  if (distance < 0 || price < 0) return { error: "Distance and price can't be negative." };
  if (efficiency <= 0) return { error: "Fuel efficiency must be above zero." };

  if (mode === "us") {
    const gallons = distance / efficiency;
    const cost = gallons * price;
    return {
      label: "Trip fuel cost",
      value: `$${fixed2(cost)}`,
      copyValue: cost.toFixed(2),
      rows: [
        { label: "Fuel needed", value: `${fmt(gallons, 3)} gal` },
        { label: "Cost per mile", value: `$${fmt(price / efficiency, 3)}` },
      ],
      steps: [
        { text: "Fuel needed", math: `${fmt(distance)} mi ÷ ${fmt(efficiency)} mpg = ${fmt(gallons, 3)} gal` },
        { text: "Multiply by the price", math: `${fmt(gallons, 3)} × $${fmt(price)} = $${fixed2(cost)}` },
      ],
    };
  }

  const liters = mode === "l100" ? (distance * efficiency) / 100 : distance / efficiency;
  const cost = liters * price;
  const per100 = mode === "l100" ? efficiency * price : (100 / efficiency) * price;
  return {
    label: "Trip fuel cost",
    value: fixed2(cost),
    copyValue: cost.toFixed(2),
    rows: [
      { label: "Fuel needed", value: `${fmt(liters, 3)} L` },
      { label: "Cost per 100 km", value: fixed2(per100) },
    ],
    steps: [
      mode === "l100"
        ? { text: "Fuel needed", math: `${fmt(distance)} km × ${fmt(efficiency)} L ÷ 100 = ${fmt(liters, 3)} L` }
        : { text: "Fuel needed", math: `${fmt(distance)} km ÷ ${fmt(efficiency)} km/L = ${fmt(liters, 3)} L` },
      { text: "Multiply by the price", math: `${fmt(liters, 3)} × ${fmt(price)} = ${fixed2(cost)}` },
    ],
  };
}

export default function FuelCostCalculator() {
  const [mode, setMode] = useState<Mode>(modes[0].id);
  const [distance, setDistance] = useState(modes[0].defaults[0]);
  const [efficiency, setEfficiency] = useState(modes[0].defaults[1]);
  const [price, setPrice] = useState(modes[0].defaults[2]);

  const cfg = modes.find((m) => m.id === mode)!;
  const values = [distance, efficiency, price].map((v) => parseFloat(v));
  const ready = [distance, efficiency, price].every((v) => v.trim() !== "") && values.every(Number.isFinite);
  const result = ready ? compute(mode, values[0], values[1], values[2]) : null;

  const chips = (f: Field) =>
    f.chips.map((c) => ({ label: `${f.chipPrefix ?? ""}${fmt(c)}${f.chipSuffix ?? ""}`, value: String(c) }));

  return (
    <div>
      <ModeTabs
        label="Unit system"
        modes={modes}
        active={mode}
        onChange={(id) => {
          const next = modes.find((m) => m.id === id)!;
          setMode(id);
          setDistance(next.defaults[0]);
          setEfficiency(next.defaults[1]);
          setPrice(next.defaults[2]);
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
            label="Clear values"
            onClick={() => {
              setDistance("");
              setEfficiency("");
              setPrice("");
            }}
          />
        }
        result={<ResultPanel result={result} emptyText="Enter distance, efficiency and price to see the cost." />}
      >
        <NumberField
          id="fuel-distance"
          label={cfg.distance.label}
          value={distance}
          onChange={setDistance}
          placeholder={cfg.distance.ph}
          chips={chips(cfg.distance)}
        />
        <NumberField
          id="fuel-efficiency"
          label={cfg.efficiency.label}
          value={efficiency}
          onChange={setEfficiency}
          placeholder={cfg.efficiency.ph}
          chips={chips(cfg.efficiency)}
        />
        <NumberField
          id="fuel-price"
          label={cfg.price.label}
          value={price}
          onChange={setPrice}
          placeholder={cfg.price.ph}
          chips={chips(cfg.price)}
        />
      </CalcPanel>

      <FormulaCards id="fuel-formulas" items={formulas} />
    </div>
  );
}
