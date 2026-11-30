"use client";

import { useState } from "react";
import type { IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  NumberField,
  ResultPanel,
  type CalcResult,
} from "@/components/tools/calculator-ui";

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "zap",
    title: "Daily energy (kWh)",
    formula: "kWh/day = watts × hours ÷ 1000",
    example: "A 100 W lamp on for 8 hours uses 100 × 8 ÷ 1000 = 0.8 kWh per day.",
  },
  {
    icon: "tag",
    title: "Daily cost",
    formula: "cost/day = kWh/day × price per kWh",
    example: "0.8 kWh at 0.16 per kWh costs 0.128 per day.",
  },
  {
    icon: "calendar",
    title: "Weekly / monthly / yearly",
    formula: "period = daily × 7 / 30 / 365",
    example: "Same daily use for 30 days: 0.8 × 30 = 24 kWh and 0.128 × 30 = 3.84 in cost.",
  },
  {
    icon: "clock",
    title: "Hours per day",
    formula: "hours = average on-time in a 24-hour day",
    example: "A fridge that runs half the day averages about 12 hours of use, not 24 at full load.",
  },
];

const fmt = (n: number, digits = 3) =>
  n.toLocaleString("en-US", { maximumFractionDigits: digits });
const fixed2 = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function compute(watts: number, hours: number, price: number): CalcResult {
  if (watts < 0 || hours < 0 || price < 0) {
    return { error: "Wattage, hours and price can't be negative." };
  }
  if (hours > 24) {
    return { error: "Hours of use per day can't be more than 24." };
  }

  const kwhDay = (watts * hours) / 1000;
  const costDay = kwhDay * price;
  const weekKwh = kwhDay * 7;
  const weekCost = costDay * 7;
  const monthKwh = kwhDay * 30;
  const monthCost = costDay * 30;
  const yearKwh = kwhDay * 365;
  const yearCost = costDay * 365;

  return {
    label: "Estimated daily cost",
    value: fixed2(costDay),
    copyValue: costDay.toFixed(2),
    rows: [
      { label: "Daily energy", value: `${fmt(kwhDay)} kWh` },
      { label: "Weekly (7 days)", value: `${fmt(weekKwh)} kWh · ${fixed2(weekCost)}` },
      { label: "Monthly (30 days)", value: `${fmt(monthKwh)} kWh · ${fixed2(monthCost)}` },
      { label: "Yearly (365 days)", value: `${fmt(yearKwh)} kWh · ${fixed2(yearCost)}` },
    ],
    steps: [
      {
        text: "Convert watt-hours to kilowatt-hours",
        math: `${fmt(watts)} W × ${fmt(hours)} h ÷ 1000 = ${fmt(kwhDay)} kWh/day`,
      },
      {
        text: "Multiply by your electricity price",
        math: `${fmt(kwhDay)} × ${fmt(price, 4)} = ${fixed2(costDay)} / day`,
      },
      {
        text: "Scale to longer periods",
        math: `×7 week · ×30 month · ×365 year`,
      },
    ],
  };
}

export default function ElectricityCostCalculator() {
  const [watts, setWatts] = useState("100");
  const [hoursPerDay, setHoursPerDay] = useState("8");
  const [priceKwh, setPriceKwh] = useState("0.16");

  const values = [watts, hoursPerDay, priceKwh].map((v) => parseFloat(v));
  const ready =
    [watts, hoursPerDay, priceKwh].every((v) => v.trim() !== "") && values.every(Number.isFinite);
  const result = ready ? compute(values[0], values[1], values[2]) : null;

  return (
    <div>
      <CalcPanel
        icon="zap"
        title="How much does this device cost to run?"
        hint="Enter wattage, hours of use per day and your price per kWh. Cost uses the same number in any currency."
        actions={
          <IconButton
            icon="eraser"
            label="Clear values"
            onClick={() => {
              setWatts("");
              setHoursPerDay("");
              setPriceKwh("");
            }}
          />
        }
        result={
          <ResultPanel result={result} emptyText="Enter wattage, hours and price to see the cost." />
        }
      >
        <NumberField
          id="elec-watts"
          label="Power draw (watts)"
          value={watts}
          onChange={setWatts}
          placeholder="100"
          chips={[
            { label: "10 W", value: "10" },
            { label: "60 W", value: "60" },
            { label: "100 W", value: "100" },
            { label: "1500 W", value: "1500" },
          ]}
        />
        <NumberField
          id="elec-hours"
          label="Hours of use per day"
          value={hoursPerDay}
          onChange={setHoursPerDay}
          placeholder="8"
          chips={[
            { label: "1 h", value: "1" },
            { label: "4 h", value: "4" },
            { label: "8 h", value: "8" },
            { label: "24 h", value: "24" },
          ]}
        />
        <NumberField
          id="elec-price"
          label="Electricity price (per kWh)"
          value={priceKwh}
          onChange={setPriceKwh}
          placeholder="0.16"
          chips={[
            { label: "0.12", value: "0.12" },
            { label: "0.16", value: "0.16" },
            { label: "0.25", value: "0.25" },
            { label: "0.40", value: "0.40" },
          ]}
        />
      </CalcPanel>

      <FormulaCards id="electricity-formulas" items={formulas} />
    </div>
  );
}
