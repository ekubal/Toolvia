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
const btnDanger =
  "rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-accent/10 transition-colors";

const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  "D-": 0.7,
  F: 0.0,
};

const GRADE_OPTIONS = Object.keys(GRADE_POINTS);

type Course = { id: string; name: string; grade: string; credits: string };

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>([{ id: "course-1", name: "", grade: "A", credits: "3" }]);

  const addCourse = () => {
    setCourses((c) => [...c, { id: newId(), name: "", grade: "A", credits: "3" }]);
  };

  const removeCourse = (id: string) => {
    setCourses((c) => (c.length <= 1 ? c : c.filter((x) => x.id !== id)));
  };

  const update = (id: string, field: keyof Omit<Course, "id">, value: string) => {
    setCourses((c) => c.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  let totalCredits = 0;
  let totalQuality = 0;
  const rows: { course: Course; cr: number; pts: number; qp: number }[] = [];

  for (const course of courses) {
    const cr = parseFloat(course.credits);
    const pts = GRADE_POINTS[course.grade];
    if (!Number.isFinite(cr) || cr <= 0 || pts === undefined) continue;
    const qp = pts * cr;
    totalCredits += cr;
    totalQuality += qp;
    rows.push({ course, cr, pts, qp });
  }

  const gpa = totalCredits > 0 ? totalQuality / totalCredits : null;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className={h3Cls}>Courses</h3>
        <p className="mb-3 text-sm text-foreground/70">Letter grades on a 4.0 scale. Quality points = grade points times credit hours.</p>
        <div className="space-y-3">
          {courses.map((course) => (
            <div key={course.id} className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1">
                <label className={labelCls} htmlFor={`cname-${course.id}`}>
                  Course name
                </label>
                <input
                  id={`cname-${course.id}`}
                  className={inputCls}
                  value={course.name}
                  onChange={(e) => update(course.id, "name", e.target.value)}
                  placeholder="Intro to Biology"
                />
              </div>
              <div className="w-full sm:w-28">
                <label className={labelCls} htmlFor={`grade-${course.id}`}>
                  Grade
                </label>
                <select
                  id={`grade-${course.id}`}
                  className={inputCls}
                  value={course.grade}
                  onChange={(e) => update(course.id, "grade", e.target.value)}
                >
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-full sm:w-24">
                <label className={labelCls} htmlFor={`cred-${course.id}`}>
                  Credits
                </label>
                <input
                  id={`cred-${course.id}`}
                  className={inputCls}
                  type="number"
                  min={0}
                  step={0.5}
                  value={course.credits}
                  onChange={(e) => update(course.id, "credits", e.target.value)}
                />
              </div>
              <button type="button" className={btnDanger} onClick={() => removeCourse(course.id)} aria-label="Remove course">
                Remove
              </button>
            </div>
          ))}
        </div>
        <button type="button" className={btnPrimary + " mt-3"} onClick={addCourse}>
          Add course
        </button>
      </div>

      <div className={cardCls}>
        <h3 className={h3Cls}>Totals</h3>
        {rows.length === 0 ? (
          <p className="text-sm text-foreground/70">Enter valid credit hours and grades to see totals.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[280px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-foreground/70">
                  <th className="py-2 pr-2 font-medium">Course</th>
                  <th className="py-2 pr-2 font-medium">Grade</th>
                  <th className="py-2 pr-2 font-medium">Pts</th>
                  <th className="py-2 pr-2 font-medium">Cr</th>
                  <th className="py-2 font-medium">QP</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ course, cr, pts, qp }) => (
                  <tr key={course.id} className="border-b border-border/60">
                    <td className="py-2 pr-2 text-foreground">{course.name || "(unnamed)"}</td>
                    <td className="py-2 pr-2">{course.grade}</td>
                    <td className="py-2 pr-2 font-mono">{pts.toFixed(1)}</td>
                    <td className="py-2 pr-2 font-mono">{cr}</td>
                    <td className="py-2 font-mono">{qp.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className={labelCls}>Credit hours</dt>
                <dd className={resultCls}>{totalCredits.toFixed(2)}</dd>
              </div>
              <div>
                <dt className={labelCls}>Quality points</dt>
                <dd className={resultCls}>{totalQuality.toFixed(2)}</dd>
              </div>
            </dl>
            <div className="mt-3">
              <p className={labelCls} id="gpa-label">
                Weighted GPA
              </p>
              <div className={resultCls} aria-labelledby="gpa-label">
                {gpa !== null ? gpa.toFixed(3) : "0.000"}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
