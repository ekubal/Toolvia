"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  chipCls,
  fieldCls,
  fieldLabelCls,
} from "@/components/tools/calculator-ui";

type Opts = {
  trimEnds: boolean;
  collapseSpaces: boolean;
  removeAllSpaces: boolean;
  removeBlankLines: boolean;
  removeTabs: boolean;
};

const samples = [
  {
    label: "Spaces",
    text: "  Hello   world   \n\n  Extra   spaces  ",
  },
  {
    label: "Tabs",
    text: "col1\tcol2\tcol3\nvalue\twith\ttabs",
  },
  {
    label: "Blank lines",
    text: "First line\n\n\nSecond line\n\nThird line",
  },
  {
    label: "Messy paste",
    text: "  Paste   from   Word\t\n\n  with   odd   spacing  \n",
  },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "alignLeft",
    title: "Trim ends",
    formula: "remove leading & trailing whitespace",
    example: "\"  hello  \" becomes \"hello\". Newlines inside the text stay.",
  },
  {
    icon: "space",
    title: "Collapse spaces",
    formula: "runs of spaces → one space",
    example: "\"a    b\" becomes \"a b\". Does nothing if “remove all spaces” is on.",
  },
  {
    icon: "x",
    title: "Remove all spaces",
    formula: "delete every U+0020 character",
    example: "Useful for codes or concatenated tokens. Tabs are separate.",
  },
  {
    icon: "listOrdered",
    title: "Blank lines & tabs",
    formula: "drop empty lines · strip \\t",
    example: "Cleaning CSV paste or code snippets without changing letter content.",
  },
];

function applyOptions(text: string, opts: Opts): string {
  let out = text;
  if (opts.removeTabs) out = out.replace(/\t/g, "");
  if (opts.removeAllSpaces) out = out.replace(/ /g, "");
  else if (opts.collapseSpaces) out = out.replace(/ +/g, " ");
  if (opts.removeBlankLines) {
    out = out
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .join("\n");
  }
  if (opts.trimEnds) out = out.trim();
  return out;
}

export default function WhitespaceRemover() {
  const [text, setText] = useState(samples[0].text);
  const [trimEnds, setTrimEnds] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [removeAllSpaces, setRemoveAllSpaces] = useState(false);
  const [removeBlankLines, setRemoveBlankLines] = useState(false);
  const [removeTabs, setRemoveTabs] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = applyOptions(text, {
    trimEnds,
    collapseSpaces,
    removeAllSpaces,
    removeBlankLines,
    removeTabs,
  });
  const removed = Math.max(0, text.length - result.length);

  const options: { key: keyof Opts; label: string; checked: boolean; disabled?: boolean; onChange: (v: boolean) => void }[] = [
    {
      key: "trimEnds",
      label: "Trim leading and trailing whitespace",
      checked: trimEnds,
      onChange: setTrimEnds,
    },
    {
      key: "collapseSpaces",
      label: "Collapse multiple spaces to one",
      checked: collapseSpaces,
      disabled: removeAllSpaces,
      onChange: setCollapseSpaces,
    },
    {
      key: "removeAllSpaces",
      label: "Remove all space characters",
      checked: removeAllSpaces,
      onChange: (v) => {
        setRemoveAllSpaces(v);
        if (v) setCollapseSpaces(false);
      },
    },
    {
      key: "removeBlankLines",
      label: "Remove blank lines",
      checked: removeBlankLines,
      onChange: setRemoveBlankLines,
    },
    {
      key: "removeTabs",
      label: "Remove tab characters",
      checked: removeTabs,
      onChange: setRemoveTabs,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div>
      <CalcPanel
        icon="space"
        title="Clean up whitespace in your text"
        hint="Toggle options and see the cleaned result update live. Everything stays in your browser."
        actions={<IconButton icon="eraser" label="Clear text" onClick={() => setText("")} />}
        result={
          <div aria-live="polite" className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Before", value: text.length.toLocaleString("en-US") },
                { label: "After", value: result.length.toLocaleString("en-US") },
                { label: "Removed", value: removed.toLocaleString("en-US") },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-card px-3 py-3 text-center"
                >
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-foreground">{s.value}</p>
                </div>
              ))}
            </div>

            {!text ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Paste text to see the cleaned result.
              </p>
            ) : (
              <div className="rounded-2xl bg-result-gradient p-4 text-panel-foreground shadow-md shadow-accent/15">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs text-panel-foreground/70">Cleaned text</p>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label="Copy cleaned text"
                    title={copied ? "Copied" : "Copy cleaned text"}
                    className="grid size-8 shrink-0 place-items-center rounded-md border border-panel-foreground/25 transition hover:bg-panel-foreground/10"
                  >
                    <Icon name={copied ? "check" : "copy"} />
                  </button>
                </div>
                <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words font-mono text-sm text-panel-accent">
                  {result || "—"}
                </pre>
              </div>
            )}
          </div>
        }
      >
        <div>
          <label htmlFor="wr-text" className={fieldLabelCls}>
            Your text
          </label>
          <textarea
            id="wr-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste messy text here..."
            rows={7}
            className={`${fieldCls} resize-y font-mono text-sm leading-relaxed`}
          />
          <div className="mt-4">
            <p className={fieldLabelCls}>Try a sample</p>
            <div className="flex flex-wrap gap-2">
              {samples.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  aria-pressed={text === s.text}
                  onClick={() => setText(s.text)}
                  className={chipCls(text === s.text)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className={fieldLabelCls}>Options</p>
          <ul className="mt-1 grid gap-2">
            {options.map((o) => (
              <li key={o.key}>
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card px-3 py-2.5 text-sm transition hover:border-accent/40 ${
                    o.disabled ? "opacity-50" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={o.checked}
                    disabled={o.disabled}
                    onChange={(e) => o.onChange(e.target.checked)}
                    className="mt-0.5 size-4 rounded border-border text-accent focus:ring-accent/20"
                  />
                  <span className="text-foreground/90">{o.label}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </CalcPanel>

      <FormulaCards id="whitespace-options" title="What each option does" icon="space" items={formulas} />
    </div>
  );
}
