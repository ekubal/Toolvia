"use client";

import { useMemo, useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";
const labelCls = "mb-1 block text-sm font-medium text-foreground";
const resultCls = "rounded-lg bg-accent-light px-3 py-2 font-mono text-sm font-bold text-accent";
const sectionCls = "rounded-lg border border-border p-4";

const activities = [
  { id: "sedentary", label: "Sedentary (little or no exercise)", mult: 1.2 },
  { id: "light", label: "Lightly active (1–3 days/week)", mult: 1.375 },
  { id: "moderate", label: "Moderately active (3–5 days/week)", mult: 1.55 },
  { id: "very", label: "Very active (6–7 days/week)", mult: 1.725 },
  { id: "extreme", label: "Extremely active (physical job or 2× training)", mult: 1.9 },
] as const;

type ActivityId = (typeof activities)[number]["id"];

const macroPct = {
  maintenance: { p: 30, c: 40, f: 30 },
  loss: { p: 35, c: 35, f: 30 },
  gain: { p: 25, c: 45, f: 30 },
} as const;

function lbsToKg(lb: number) {
  return lb * 0.45359237;
}

function macroGrams(calories: number, split: { p: number; c: number; f: number }) {
  const round1 = (n: number) => Math.round(n * 10) / 10;
  return {
    protein: round1((calories * (split.p / 100)) / 4),
    carbs: round1((calories * (split.c / 100)) / 4),
    fat: round1((calories * (split.f / 100)) / 9),
  };
}

const toggleBtn = (on: boolean) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    on ? "bg-accent text-background" : "bg-muted text-muted-foreground hover:text-foreground"
  }`;

export default function CalorieCalculator() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [weight, setWeight] = useState("");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ftin">("cm");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [activity, setActivity] = useState<ActivityId>("moderate");

  const parsed = useMemo(() => {
    const ageN = parseFloat(age);
    const wRaw = parseFloat(weight);
    const cmRaw = parseFloat(heightCm);
    const ftN = parseFloat(heightFt);
    const inN = parseFloat(heightIn);

    let weightKg: number | null = null;
    if (Number.isFinite(wRaw) && wRaw > 0) {
      weightKg = weightUnit === "kg" ? wRaw : lbsToKg(wRaw);
    }

    let heightCmVal: number | null = null;
    if (heightUnit === "cm" && Number.isFinite(cmRaw) && cmRaw > 0) {
      heightCmVal = cmRaw;
    } else if (heightUnit === "ftin") {
      const ftOk = Number.isFinite(ftN) && ftN >= 0;
      const inOk = Number.isFinite(inN) && inN >= 0;
      if (ftOk || inOk) {
        const totalIn = (ftOk ? ftN : 0) * 12 + (inOk ? inN : 0);
        if (totalIn > 0) heightCmVal = totalIn * 2.54;
      }
    }

    const mult = activities.find((a) => a.id === activity)?.mult ?? 1.55;
    const valid =
      weightKg !== null &&
      heightCmVal !== null &&
      Number.isFinite(ageN) &&
      ageN > 0 &&
      ageN < 130;

    let bmr: number | null = null;
    let tdee: number | null = null;
    if (valid && weightKg !== null && heightCmVal !== null) {
      const s = gender === "female" ? -161 : 5;
      bmr = 10 * weightKg + 6.25 * heightCmVal - 5 * ageN + s;
      if (Number.isFinite(bmr) && bmr > 0) {
        tdee = bmr * mult;
      } else {
        bmr = null;
      }
    }

    return { valid: Boolean(valid && bmr !== null && tdee !== null), bmr, tdee };
  }, [age, gender, weight, weightUnit, heightUnit, heightCm, heightFt, heightIn, activity]);

  const lossCal = parsed.tdee !== null ? Math.round(parsed.tdee - 500) : null;
  const gainCal = parsed.tdee !== null ? Math.round(parsed.tdee + 500) : null;
  const maintCal = parsed.tdee !== null ? Math.round(parsed.tdee) : null;

  const macroRows =
    maintCal !== null && lossCal !== null && gainCal !== null
      ? [
          { key: "maintenance", label: "Maintenance (TDEE)", kcal: maintCal, split: macroPct.maintenance },
          { key: "loss", label: "Weight loss (−500 kcal)", kcal: lossCal, split: macroPct.loss },
          { key: "gain", label: "Weight gain (+500 kcal)", kcal: gainCal, split: macroPct.gain },
        ]
      : [];

  return (
    <div className="space-y-6">
      <div className={sectionCls}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="cal-age" className={labelCls}>
              Age (years)
            </label>
            <input
              id="cal-age"
              type="number"
              min={1}
              max={120}
              step={1}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="30"
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <span id="cal-gender-legend" className={labelCls}>
              Gender
            </span>
            <div className="flex flex-wrap gap-4" role="radiogroup" aria-labelledby="cal-gender-legend">
              <label htmlFor="cal-gender-male" className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  id="cal-gender-male"
                  type="radio"
                  name="cal-gender"
                  checked={gender === "male"}
                  onChange={() => setGender("male")}
                  className="border-border text-accent focus:ring-accent/20"
                />
                <span>Male</span>
              </label>
              <label htmlFor="cal-gender-female" className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  id="cal-gender-female"
                  type="radio"
                  name="cal-gender"
                  checked={gender === "female"}
                  onChange={() => setGender("female")}
                  className="border-border text-accent focus:ring-accent/20"
                />
                <span>Female</span>
              </label>
            </div>
          </div>

          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="cal-weight" className="text-sm font-medium text-foreground">
                Weight ({weightUnit === "kg" ? "kg" : "lbs"})
              </label>
              <div className="flex gap-2">
                <button type="button" onClick={() => setWeightUnit("kg")} className={toggleBtn(weightUnit === "kg")}>
                  kg
                </button>
                <button type="button" onClick={() => setWeightUnit("lbs")} className={toggleBtn(weightUnit === "lbs")}>
                  lbs
                </button>
              </div>
            </div>
            <input
              id="cal-weight"
              type="number"
              min={0}
              step="any"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={weightUnit === "kg" ? "70" : "154"}
              className={inputCls}
            />
          </div>

          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-foreground">Height</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setHeightUnit("cm")} className={toggleBtn(heightUnit === "cm")}>
                  cm
                </button>
                <button type="button" onClick={() => setHeightUnit("ftin")} className={toggleBtn(heightUnit === "ftin")}>
                  ft / in
                </button>
              </div>
            </div>
            {heightUnit === "cm" ? (
              <>
                <label htmlFor="cal-height-cm" className={labelCls}>
                  Centimeters
                </label>
                <input
                  id="cal-height-cm"
                  type="number"
                  min={0}
                  step="any"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  placeholder="175"
                  className={inputCls}
                />
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="cal-height-ft" className={labelCls}>
                    Feet
                  </label>
                  <input
                    id="cal-height-ft"
                    type="number"
                    min={0}
                    step={1}
                    value={heightFt}
                    onChange={(e) => setHeightFt(e.target.value)}
                    placeholder="5"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="cal-height-in" className={labelCls}>
                    Inches
                  </label>
                  <input
                    id="cal-height-in"
                    type="number"
                    min={0}
                    max={11.99}
                    step="any"
                    value={heightIn}
                    onChange={(e) => setHeightIn(e.target.value)}
                    placeholder="9"
                    className={inputCls}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="cal-activity" className={labelCls}>
              Activity level
            </label>
            <select
              id="cal-activity"
              value={activity}
              onChange={(e) => setActivity(e.target.value as ActivityId)}
              className={inputCls}
            >
              {activities.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {parsed.valid && parsed.bmr !== null && maintCal !== null && (
        <div className="space-y-4">
          <div className={sectionCls}>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Energy (kcal/day)</h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-muted-foreground">BMR (basal metabolic rate)</dt>
                <dd className={resultCls}>{Math.round(parsed.bmr)} kcal</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">TDEE (maintenance)</dt>
                <dd className={resultCls}>{maintCal} kcal</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Estimated weight loss target</dt>
                <dd className={resultCls}>{lossCal} kcal</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Estimated weight gain target</dt>
                <dd className={resultCls}>{gainCal} kcal</dd>
              </div>
            </dl>
          </div>

          <div className={sectionCls}>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Suggested macros (grams/day)</h3>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[280px] text-left text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="border-b border-border px-3 py-2 font-medium text-foreground">Goal</th>
                    <th className="border-b border-border px-3 py-2 font-medium text-foreground">kcal</th>
                    <th className="border-b border-border px-3 py-2 font-mono font-medium text-foreground">P</th>
                    <th className="border-b border-border px-3 py-2 font-mono font-medium text-foreground">C</th>
                    <th className="border-b border-border px-3 py-2 font-mono font-medium text-foreground">F</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-card">
                  {macroRows.map((row) => {
                    const m = macroGrams(row.kcal, row.split);
                    return (
                      <tr key={row.key}>
                        <td className="px-3 py-2 text-foreground">{row.label}</td>
                        <td className="px-3 py-2 font-mono text-muted-foreground">{row.kcal}</td>
                        <td className="px-3 py-2 font-mono text-accent">{m.protein} g</td>
                        <td className="px-3 py-2 font-mono text-accent">{m.carbs} g</td>
                        <td className="px-3 py-2 font-mono text-accent">{m.fat} g</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
