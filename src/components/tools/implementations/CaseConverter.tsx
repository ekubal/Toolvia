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

const capitalize = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);

// Splits "userProfileURL", "user_profile-url" or "User profile URL" into ["user", "profile", "url"]
const words = (s: string) =>
  s
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((w) => w.toLowerCase());

type Conversion = { id: string; label: string; group: "Writing" | "Code"; fn: (s: string) => string };

const conversions: Conversion[] = [
  { id: "upper", label: "UPPERCASE", group: "Writing", fn: (s) => s.toUpperCase() },
  { id: "lower", label: "lowercase", group: "Writing", fn: (s) => s.toLowerCase() },
  {
    id: "title",
    label: "Title Case",
    group: "Writing",
    fn: (s) => s.toLowerCase().replace(/\p{L}[\p{L}\p{N}'’]*/gu, capitalize),
  },
  {
    id: "sentence",
    label: "Sentence case",
    group: "Writing",
    fn: (s) => s.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)(\p{L})/gu, (_, sep: string, c: string) => sep + c.toUpperCase()),
  },
  {
    id: "camel",
    label: "camelCase",
    group: "Code",
    fn: (s) => words(s).map((w, i) => (i === 0 ? w : capitalize(w))).join(""),
  },
  { id: "pascal", label: "PascalCase", group: "Code", fn: (s) => words(s).map(capitalize).join("") },
  { id: "snake", label: "snake_case", group: "Code", fn: (s) => words(s).join("_") },
  { id: "kebab", label: "kebab-case", group: "Code", fn: (s) => words(s).join("-") },
  { id: "constant", label: "CONSTANT_CASE", group: "Code", fn: (s) => words(s).join("_").toUpperCase() },
];

const samples = [
  { label: "Sentence", text: "the quick brown fox jumps over the lazy dog. it barked twice!" },
  { label: "Headline", text: "HOW TO WRITE A GREAT HEADLINE" },
  { label: "Variable", text: "userProfileImageUrl" },
  { label: "File name", text: "monthly-sales_report 2026" },
];

const styles: { icon: IconName; title: string; formula: string; example: string }[] = [
  { icon: "type", title: "Sentence case", formula: "The quick brown fox.", example: "Body text, UI labels and most headings in modern style guides." },
  { icon: "type", title: "Title Case", formula: "The Quick Brown Fox", example: "Book, article and song titles; every word starts with a capital." },
  { icon: "type", title: "UPPERCASE", formula: "THE QUICK BROWN FOX", example: "Acronyms, short labels and warnings. Avoid it for long text." },
  { icon: "code", title: "camelCase", formula: "quickBrownFox", example: "Variables and functions in JavaScript, Java and Swift." },
  { icon: "code", title: "PascalCase", formula: "QuickBrownFox", example: "Classes, types and React components." },
  { icon: "code", title: "snake_case", formula: "quick_brown_fox", example: "Python variables, database columns and file names." },
  { icon: "code", title: "kebab-case", formula: "quick-brown-fox", example: "URLs, CSS classes and npm package names." },
  { icon: "code", title: "CONSTANT_CASE", formula: "QUICK_BROWN_FOX", example: "Constants and environment variables." },
  { icon: "type", title: "lowercase", formula: "the quick brown fox", example: "Tags, hashtags and normalising text before comparing it." },
];

export default function CaseConverter() {
  const [input, setInput] = useState(samples[0].text);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
    } catch {}
  };

  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0;
  const lineCount = input ? input.split("\n").length : 0;

  return (
    <div>
      <CalcPanel
        icon="caseSensitive"
        title="Convert text case"
        hint="Type or paste text. Every format updates as you type."
        actions={<IconButton icon="eraser" label="Clear text" onClick={() => setInput("")} />}
        stacked
        result={
          <div aria-live="polite">
            {!input.trim() ? (
              <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Enter some text to see it in every case.
              </p>
            ) : (
              <div className="grid items-start gap-6 lg:grid-cols-2">
                {(["Writing", "Code"] as const).map((group) => (
                  <div key={group}>
                    <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-light text-accent">
                        <Icon name={group === "Writing" ? "type" : "code"} className="size-4" />
                      </span>
                      {group === "Writing" ? "Writing styles" : "Code styles"}
                    </h3>
                    <ul className="mt-4 grid gap-3">
                      {conversions
                        .filter((c) => c.group === group)
                        .map((c) => {
                          const out = c.fn(input);
                          const done = copied === c.id;
                          return (
                            <li
                              key={c.id}
                              className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-2xl bg-result-gradient p-4 text-panel-foreground shadow-md shadow-accent/15"
                            >
                              <div className="min-w-0">
                                <p className="text-xs text-panel-foreground/70">{c.label}</p>
                                <p className="mt-1 max-h-28 overflow-auto font-mono text-sm break-words whitespace-pre-wrap text-panel-accent">
                                  {out || "–"}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => copy(c.id, out)}
                                aria-label={`Copy ${c.label}`}
                                title={done ? "Copied" : `Copy ${c.label}`}
                                className="grid size-8 shrink-0 place-items-center rounded-md border border-panel-foreground/25 transition hover:bg-panel-foreground/10"
                              >
                                <Icon name={done ? "check" : "copy"} />
                              </button>
                            </li>
                          );
                        })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        }
      >
        <div>
          <label htmlFor="case-input" className={fieldLabelCls}>
            Your text
          </label>
          <textarea
            id="case-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste your text here..."
            rows={5}
            className={`${fieldCls} resize-y text-base leading-relaxed`}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {input.length.toLocaleString("en-US")} characters · {wordCount.toLocaleString("en-US")} words ·{" "}
            {lineCount.toLocaleString("en-US")} lines
          </p>
          <div className="mt-4">
            <p className={fieldLabelCls}>Try a sample</p>
            <div className="flex flex-wrap gap-2">
              {samples.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  aria-pressed={input === s.text}
                  onClick={() => setInput(s.text)}
                  className={chipCls(input === s.text)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </CalcPanel>

      <FormulaCards id="case-styles" title="Case styles explained" icon="caseSensitive" items={styles} />
    </div>
  );
}
