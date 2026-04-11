"use client";

import { useState } from "react";

function applyOptions(
  text: string,
  opts: {
    trimEnds: boolean;
    collapseSpaces: boolean;
    removeAllSpaces: boolean;
    removeBlankLines: boolean;
    removeTabs: boolean;
  },
): string {
  let out = text;
  if (opts.removeTabs) {
    out = out.replace(/\t/g, "");
  }
  if (opts.removeAllSpaces) {
    out = out.replace(/ /g, "");
  } else if (opts.collapseSpaces) {
    out = out.replace(/ +/g, " ");
  }
  if (opts.removeBlankLines) {
    out = out
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .join("\n");
  }
  if (opts.trimEnds) {
    out = out.trim();
  }
  return out;
}

export default function WhitespaceRemover() {
  const [text, setText] = useState("");
  const [trimEnds, setTrimEnds] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [removeAllSpaces, setRemoveAllSpaces] = useState(false);
  const [removeBlankLines, setRemoveBlankLines] = useState(false);
  const [removeTabs, setRemoveTabs] = useState(false);

  const result = applyOptions(text, {
    trimEnds,
    collapseSpaces,
    removeAllSpaces,
    removeBlankLines,
    removeTabs,
  });

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="wr-text" className="mb-1 block text-sm font-medium text-foreground/70">
          Input
        </label>
        <textarea
          id="wr-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <div className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Options</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={trimEnds}
              onChange={(e) => setTrimEnds(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent/20"
            />
            <span className="text-foreground/80">Trim leading and trailing whitespace</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={collapseSpaces}
              onChange={(e) => setCollapseSpaces(e.target.checked)}
              disabled={removeAllSpaces}
              className="rounded border-border text-accent focus:ring-accent/20 disabled:opacity-50"
            />
            <span className="text-foreground/80">Collapse multiple spaces to one</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={removeAllSpaces}
              onChange={(e) => {
                setRemoveAllSpaces(e.target.checked);
                if (e.target.checked) setCollapseSpaces(false);
              }}
              className="rounded border-border text-accent focus:ring-accent/20"
            />
            <span className="text-foreground/80">Remove all space characters</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={removeBlankLines}
              onChange={(e) => setRemoveBlankLines(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent/20"
            />
            <span className="text-foreground/80">Remove blank lines</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={removeTabs}
              onChange={(e) => setRemoveTabs(e.target.checked)}
              className="rounded border-border text-accent focus:ring-accent/20"
            />
            <span className="text-foreground/80">Remove tab characters</span>
          </label>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <div>
          <span className="font-medium text-foreground/70">Before: </span>
          <span className="rounded-lg bg-accent/10 px-2 py-1 font-mono font-bold text-accent">{text.length}</span>
          <span className="text-foreground/60"> characters</span>
        </div>
        <div>
          <span className="font-medium text-foreground/70">After: </span>
          <span className="rounded-lg bg-accent/10 px-2 py-1 font-mono font-bold text-accent">{result.length}</span>
          <span className="text-foreground/60"> characters</span>
        </div>
      </div>
      <div>
        <label htmlFor="wr-out" className="mb-1 block text-sm font-medium text-foreground/70">
          Result
        </label>
        <textarea
          id="wr-out"
          readOnly
          value={result}
          rows={8}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
    </div>
  );
}
