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

const COMBINE_STRIKE = "\u0336";
const COMBINE_UNDER = "\u0332";
const COMBINE_SLASH = "\u0338";

type Variant = { id: "strike" | "under" | "slash"; label: string; code: string; mark: string; icon: IconName };

const variants: Variant[] = [
  { id: "strike", label: "Strikethrough", code: "U+0336", mark: COMBINE_STRIKE, icon: "strikethrough" },
  { id: "under", label: "Underline", code: "U+0332", mark: COMBINE_UNDER, icon: "underline" },
  { id: "slash", label: "Slash overlay", code: "U+0338", mark: COMBINE_SLASH, icon: "slash" },
];

const samples = [
  { label: "Done", text: "Buy milk\nFinish report" },
  { label: "Price", text: "Was $49.99 now $29.99" },
  { label: "Chat", text: "this is fine" },
  { label: "Code", text: "deprecatedFeature()" },
];

const styles: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "strikethrough",
    title: "Combining long stroke (U+0336)",
    formula: "each character + U+0336",
    example: "Looks like crossed-out text in many chat apps and documents.",
  },
  {
    icon: "underline",
    title: "Combining low line (U+0332)",
    formula: "each character + U+0332",
    example: "Adds a line under each glyph. Useful when real underline markup is unavailable.",
  },
  {
    icon: "slash",
    title: "Combining long solidus (U+0338)",
    formula: "each character + U+0338",
    example: "Overlays a slash through letters. Rendering varies a lot by font.",
  },
  {
    icon: "info",
    title: "Newlines stay plain",
    formula: "\\n and \\r are not marked",
    example: "Line breaks keep working so multi-line lists stay readable.",
  },
];

function combineEachChar(text: string, mark: string): string {
  return [...text]
    .map((ch) => {
      if (ch === "\n" || ch === "\r") return ch;
      return ch + mark;
    })
    .join("");
}

export default function StrikethroughText() {
  const [text, setText] = useState(samples[0].text);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
    } catch {
      /* ignore */
    }
  };

  const charCount = text.length;
  const lineCount = text ? text.split("\n").length : 0;

  return (
    <div>
      <CalcPanel
        icon="strikethrough"
        title="Style text with Unicode overlays"
        hint="Type or paste text. Each combining mark is applied after every character except newlines."
        actions={<IconButton icon="eraser" label="Clear text" onClick={() => setText("")} />}
        stacked
        result={
          <div aria-live="polite">
            {!text.trim() ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Enter some text to see strikethrough, underline and slash variants.
              </p>
            ) : (
              <ul className="grid gap-3">
                {variants.map((v) => {
                  const out = combineEachChar(text, v.mark);
                  const done = copied === v.id;
                  return (
                    <li
                      key={v.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-2xl bg-result-gradient p-4 text-panel-foreground shadow-md shadow-accent/15"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-xs text-panel-foreground/70">
                          <Icon name={v.icon} className="size-3.5" />
                          {v.label}
                          <span className="font-mono opacity-80">{v.code}</span>
                        </p>
                        <p className="mt-1 max-h-36 overflow-auto font-mono text-sm break-words whitespace-pre-wrap text-panel-accent">
                          {out || "–"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(v.id, out)}
                        aria-label={`Copy ${v.label}`}
                        title={done ? "Copied" : `Copy ${v.label}`}
                        className="grid size-8 shrink-0 place-items-center rounded-md border border-panel-foreground/25 transition hover:bg-panel-foreground/10"
                      >
                        <Icon name={done ? "check" : "copy"} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        }
      >
        <div>
          <label htmlFor="st-input" className={fieldLabelCls}>
            Your text
          </label>
          <textarea
            id="st-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            rows={5}
            className={`${fieldCls} resize-y font-mono text-base leading-relaxed`}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {charCount.toLocaleString("en-US")} characters · {lineCount.toLocaleString("en-US")} lines
          </p>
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
      </CalcPanel>

      <FormulaCards id="strikethrough-marks" title="Combining marks explained" icon="strikethrough" items={styles} />
    </div>
  );
}
