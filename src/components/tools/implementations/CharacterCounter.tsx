"use client";

import { useState } from "react";

function analyze(text: string) {
  const total = text.length;
  let letters = 0;
  let digits = 0;
  let spaces = 0;
  let special = 0;

  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (c === " ") {
      spaces += 1;
    } else if (/[\p{L}]/u.test(c)) {
      letters += 1;
    } else if (/[\p{Nd}]/u.test(c)) {
      digits += 1;
    } else {
      special += 1;
    }
  }

  const withoutSpaces = text.replace(/\s/g, "").length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;

  const sentences = trimmed ? trimmed.split(/(?<=[.!?])\s+/).filter(Boolean).length : 0;

  const paraBlocks = text.split(/\n\s*\n/).filter((b) => b.trim().length > 0);
  const paragraphs = trimmed ? (paraBlocks.length > 0 ? paraBlocks.length : 1) : 0;
  const lines = text.length === 0 ? 0 : text.split("\n").length;

  return {
    total,
    withoutSpaces,
    letters,
    digits,
    spaces,
    special,
    words,
    sentences,
    paragraphs,
    lines,
  };
}

export default function CharacterCounter() {
  const [text, setText] = useState("");
  const stats = analyze(text);

  const items: { label: string; value: number | string }[] = [
    { label: "Total characters", value: stats.total },
    { label: "Without whitespace", value: stats.withoutSpaces },
    { label: "Letters", value: stats.letters },
    { label: "Digits", value: stats.digits },
    { label: "Space characters", value: stats.spaces },
    { label: "Other characters", value: stats.special },
    { label: "Words", value: stats.words },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Lines", value: stats.lines },
  ];

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="cc-text" className="mb-1 block text-sm font-medium text-foreground/70">
          Your text
        </label>
        <textarea
          id="cc-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type text to analyze..."
          rows={10}
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
      <div className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground/80">Breakdown</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.label} className="rounded-lg border border-border bg-background p-3 text-center">
              <div className="rounded-lg bg-accent/10 px-2 py-1 font-mono text-lg font-bold text-accent">{item.value}</div>
              <div className="mt-1 text-xs text-foreground/60">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
