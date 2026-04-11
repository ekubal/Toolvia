"use client";

import { Fragment, useState } from "react";

type DiffRow =
  | { type: "unchanged"; oldNum: number; newNum: number; text: string }
  | { type: "removed"; oldNum: number; text: string }
  | { type: "added"; newNum: number; text: string }
  | { type: "modified"; oldNum: number; newNum: number; oldText: string; newText: string };

function buildLineDiff(originalLines: string[], modifiedLines: string[]): DiffRow[] {
  const a = originalLines;
  const b = modifiedLines;
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  type Raw = { kind: "match"; i: number; j: number } | { kind: "del"; i: number } | { kind: "ins"; j: number };
  const raw: Raw[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      raw.push({ kind: "match", i: i - 1, j: j - 1 });
      i--;
      j--;
    } else if (i > 0 && (j === 0 || dp[i - 1][j] >= dp[i][j - 1])) {
      raw.push({ kind: "del", i: i - 1 });
      i--;
    } else {
      raw.push({ kind: "ins", j: j - 1 });
      j--;
    }
  }
  raw.reverse();
  const merged: DiffRow[] = [];
  for (let k = 0; k < raw.length; k++) {
    const cur = raw[k];
    const next = raw[k + 1];
    if (cur.kind === "del" && next?.kind === "ins") {
      merged.push({
        type: "modified",
        oldNum: cur.i + 1,
        newNum: next.j + 1,
        oldText: a[cur.i],
        newText: b[next.j],
      });
      k++;
    } else if (cur.kind === "match") {
      merged.push({
        type: "unchanged",
        oldNum: cur.i + 1,
        newNum: cur.j + 1,
        text: a[cur.i],
      });
    } else if (cur.kind === "del") {
      merged.push({ type: "removed", oldNum: cur.i + 1, text: a[cur.i] });
    } else {
      merged.push({ type: "added", newNum: cur.j + 1, text: b[cur.j] });
    }
  }
  return merged;
}

function countStats(rows: DiffRow[]) {
  let unchanged = 0;
  let removed = 0;
  let added = 0;
  for (const r of rows) {
    if (r.type === "unchanged") unchanged++;
    else if (r.type === "removed") removed++;
    else if (r.type === "added") added++;
    else {
      removed++;
      added++;
    }
  }
  return { unchanged, removed, added };
}

export default function DiffChecker() {
  const [original, setOriginal] = useState("");
  const [modified, setModified] = useState("");
  const [rows, setRows] = useState<DiffRow[] | null>(null);

  function handleCompare() {
    const a = original.split("\n");
    const b = modified.split("\n");
    setRows(buildLineDiff(a, b));
  }

  const stats = rows ? countStats(rows) : null;

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="diff-checker-original" className="mb-1 block text-sm font-medium text-foreground">
              Original
            </label>
            <textarea
              id="diff-checker-original"
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              rows={10}
              className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label htmlFor="diff-checker-modified" className="mb-1 block text-sm font-medium text-foreground">
              Modified
            </label>
            <textarea
              id="diff-checker-modified"
              value={modified}
              onChange={(e) => setModified(e.target.value)}
              rows={10}
              className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
        <div className="mt-4">
          <button
            type="button"
            onClick={handleCompare}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Compare
          </button>
        </div>
      </div>

      {stats && (
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span>
            Lines added: <span className="font-medium text-foreground">{stats.added}</span>
          </span>
          <span>
            Lines removed: <span className="font-medium text-foreground">{stats.removed}</span>
          </span>
          <span>
            Lines unchanged: <span className="font-medium text-foreground">{stats.unchanged}</span>
          </span>
        </div>
      )}

      {rows && (
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="mb-2 text-sm font-medium text-foreground">Unified diff</div>
          <div className="overflow-x-auto rounded-md border border-border bg-accent-light font-mono text-sm">
            <table className="w-full border-collapse text-left">
              <tbody>
                {rows.map((row, idx) => {
                  if (row.type === "unchanged") {
                    return (
                      <tr key={`u-${idx}`}>
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right text-muted-foreground">
                          {row.oldNum}
                        </td>
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right text-muted-foreground">
                          {row.newNum}
                        </td>
                        <td className="w-8 shrink-0 px-2 py-1 text-muted-foreground"> </td>
                        <td className="px-2 py-1 text-foreground">{row.text}</td>
                      </tr>
                    );
                  }
                  if (row.type === "removed") {
                    return (
                      <tr key={`r-${idx}`} className="bg-red-100 text-red-800">
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right">{row.oldNum}</td>
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right text-muted-foreground/70">
                          {"\u00a0"}
                        </td>
                        <td className="w-8 shrink-0 px-2 py-1">-</td>
                        <td className="px-2 py-1">{row.text}</td>
                      </tr>
                    );
                  }
                  if (row.type === "added") {
                    return (
                      <tr key={`a-${idx}`} className="bg-green-100 text-green-800">
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right text-muted-foreground/70">
                          {"\u00a0"}
                        </td>
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right">{row.newNum}</td>
                        <td className="w-8 shrink-0 px-2 py-1">+</td>
                        <td className="px-2 py-1">{row.text}</td>
                      </tr>
                    );
                  }
                  return (
                    <Fragment key={`m-${idx}`}>
                      <tr className="bg-red-100 text-red-800">
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right">{row.oldNum}</td>
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right text-muted-foreground/70">
                          {"\u00a0"}
                        </td>
                        <td className="w-8 shrink-0 px-2 py-1">-</td>
                        <td className="px-2 py-1">{row.oldText}</td>
                      </tr>
                      <tr className="bg-green-100 text-green-800">
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right text-muted-foreground/70">
                          {"\u00a0"}
                        </td>
                        <td className="w-12 shrink-0 border-r border-border px-2 py-1 text-right">{row.newNum}</td>
                        <td className="w-8 shrink-0 px-2 py-1">+</td>
                        <td className="px-2 py-1">{row.newText}</td>
                      </tr>
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
