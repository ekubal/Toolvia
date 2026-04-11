"use client";

import { useState } from "react";

const categories = [
  { max: 16, label: "Severe Thinness", color: "bg-red-500" },
  { max: 17, label: "Moderate Thinness", color: "bg-orange-400" },
  { max: 18.5, label: "Mild Thinness", color: "bg-yellow-400" },
  { max: 25, label: "Normal", color: "bg-green-500" },
  { max: 30, label: "Overweight", color: "bg-yellow-400" },
  { max: 35, label: "Obese Class I", color: "bg-orange-400" },
  { max: 40, label: "Obese Class II", color: "bg-red-400" },
  { max: Infinity, label: "Obese Class III", color: "bg-red-600" },
];

function getCategory(bmi: number) {
  return categories.find((c) => bmi < c.max) || categories[categories.length - 1];
}

export default function BmiCalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");

  let bmi: number | null = null;
  if (unit === "metric" && weight && height) {
    const h = parseFloat(height) / 100;
    bmi = parseFloat(weight) / (h * h);
  } else if (unit === "imperial" && weight && (heightFt || heightIn)) {
    const totalInches = (parseFloat(heightFt) || 0) * 12 + (parseFloat(heightIn) || 0);
    if (totalInches > 0) bmi = (parseFloat(weight) * 703) / (totalInches * totalInches);
  }

  const result = bmi && isFinite(bmi) ? Math.round(bmi * 10) / 10 : null;
  const cat = result ? getCategory(result) : null;

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(["metric", "imperial"] as const).map((u) => (
          <button
            key={u}
            onClick={() => setUnit(u)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              unit === u ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {u === "metric" ? "Metric (kg/cm)" : "Imperial (lb/ft)"}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="bmi-weight" className="mb-1 block text-sm font-medium text-gray-700">
            Weight ({unit === "metric" ? "kg" : "lb"})
          </label>
          <input
            id="bmi-weight"
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={unit === "metric" ? "70" : "154"}
            className="w-28 rounded-lg border border-gray-300 p-2.5 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        {unit === "metric" ? (
          <div>
            <label htmlFor="bmi-height-cm" className="mb-1 block text-sm font-medium text-gray-700">Height (cm)</label>
            <input
              id="bmi-height-cm"
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
              className="w-28 rounded-lg border border-gray-300 p-2.5 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
            />
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="bmi-height-feet" className="mb-1 block text-sm font-medium text-gray-700">Feet</label>
              <input
                id="bmi-height-feet"
                type="number"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                placeholder="5"
                className="w-20 rounded-lg border border-gray-300 p-2.5 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="bmi-height-inches" className="mb-1 block text-sm font-medium text-gray-700">Inches</label>
              <input
                id="bmi-height-inches"
                type="number"
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
                placeholder="9"
                className="w-20 rounded-lg border border-gray-300 p-2.5 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
              />
            </div>
          </>
        )}
      </div>

      {result && cat && (
        <div className="rounded-xl bg-gray-50 p-6 text-center">
          <div className="text-sm text-gray-500">Your BMI</div>
          <div className="mt-1 text-5xl font-bold text-gray-900">{result}</div>
          <div className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium text-white ${cat.color}`}>
            {cat.label}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-gray-600">BMI Range</th>
              <th className="px-3 py-2 text-left font-medium text-gray-600">Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.slice(0, -1).map((c, i) => (
              <tr key={i} className={result && cat === c ? "bg-indigo-50" : ""}>
                <td className="px-3 py-2 font-mono text-gray-700">
                  {i === 0 ? `< ${c.max}` : `${categories[i - 1].max} – ${c.max}`}
                </td>
                <td className="px-3 py-2 text-gray-700">{c.label}</td>
              </tr>
            ))}
            <tr className={result && cat === categories[categories.length - 1] ? "bg-indigo-50" : ""}>
              <td className="px-3 py-2 font-mono text-gray-700">≥ 40</td>
              <td className="px-3 py-2 text-gray-700">Obese Class III</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
