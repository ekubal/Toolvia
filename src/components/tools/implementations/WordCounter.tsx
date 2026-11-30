"use client";

import { useState } from "react";
import { type IconName } from "@/components/tools/icons";
import {
  CalcPanel,
  FormulaCards,
  IconButton,
  ResultPanel,
  chipCls,
  fieldCls,
  fieldLabelCls,
  type CalcResult,
} from "@/components/tools/calculator-ui";

const READING_WPM = 200;
const SPEAKING_WPM = 150;

function formatDuration(words: number, wpm: number) {
  if (words <= 0) return "0 sec";
  const totalSeconds = Math.round((words / wpm) * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes <= 0) return `${seconds} sec`;
  if (seconds === 0) return `${minutes} min`;
  return `${minutes} min ${seconds} sec`;
}

function analyze(text: string) {
  const trimmed = text.trim();
  const lines = text ? text.split("\n").length : 0;

  if (!trimmed) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingTime: "0 sec",
      speakingTime: "0 sec",
    };
  }

  const words = trimmed.split(/\s+/).length;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const sentences = (trimmed.match(/[.!?]+/g) || []).length || 1;
  const paragraphs = trimmed.split(/\n\s*\n/).filter(Boolean).length || 1;

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    readingTime: formatDuration(words, READING_WPM),
    speakingTime: formatDuration(words, SPEAKING_WPM),
  };
}

const samples = [
  {
    label: "Tweet",
    text: "Just shipped a tiny word counter. Paste text, get counts, reading time, and a one-click summary copy.",
  },
  {
    label: "Paragraph",
    text: "Good writing is clear writing. Cut filler, keep verbs active, and let every sentence earn its place. Readers notice when you respect their time.",
  },
  {
    label: "Essay",
    text: "Word count tools help writers hit brief limits without guessing.\n\nEditors use character limits for headlines and meta descriptions. Speakers care about pacing: about 150 words per minute keeps a talk comfortable.\n\nPaste a draft, check the numbers, then revise until the length matches the goal.",
  },
];

const formulas: { icon: IconName; title: string; formula: string; example: string }[] = [
  {
    icon: "type",
    title: "Word count",
    formula: "words = split on whitespace",
    example: "\"Hello world\" → 2 words. Leading and trailing spaces are ignored.",
  },
  {
    icon: "grid",
    title: "Character count",
    formula: "chars · chars without spaces",
    example: "\"Hi there\" → 8 characters, or 7 without spaces.",
  },
  {
    icon: "listOrdered",
    title: "Reading time",
    formula: `words ÷ ${READING_WPM} wpm`,
    example: "400 words ≈ 2 min. Average silent reading speed for adults.",
  },
  {
    icon: "info",
    title: "Speaking time",
    formula: `words ÷ ${SPEAKING_WPM} wpm`,
    example: "300 words ≈ 2 min. Comfortable pace for presentations and scripts.",
  },
  {
    icon: "sigma",
    title: "Sentences and paragraphs",
    formula: "sentences ≈ [.!?]+ · paragraphs ≈ blank lines",
    example: "A block without blank lines counts as one paragraph. No end punctuation still counts as one sentence.",
  },
];

function buildResult(text: string): CalcResult | null {
  if (!text.trim()) return null;

  const s = analyze(text);
  const fmt = (n: number) => n.toLocaleString("en-US");

  const copyValue = [
    `Words: ${fmt(s.words)}`,
    `Characters: ${fmt(s.characters)}`,
    `Characters (no spaces): ${fmt(s.charactersNoSpaces)}`,
    `Sentences: ${fmt(s.sentences)}`,
    `Paragraphs: ${fmt(s.paragraphs)}`,
    `Lines: ${fmt(s.lines)}`,
    `Reading time: ${s.readingTime}`,
    `Speaking time: ${s.speakingTime}`,
  ].join("\n");

  return {
    label: "Words",
    value: fmt(s.words),
    copyValue,
    rows: [
      { label: "Characters", value: fmt(s.characters) },
      { label: "Characters (no spaces)", value: fmt(s.charactersNoSpaces) },
      { label: "Sentences", value: fmt(s.sentences) },
      { label: "Paragraphs", value: fmt(s.paragraphs) },
      { label: "Lines", value: fmt(s.lines) },
      { label: "Reading time", value: s.readingTime },
      { label: "Speaking time", value: s.speakingTime },
    ],
    steps: [
      {
        text: "Count words by splitting on whitespace",
        math: `${fmt(s.words)} word${s.words === 1 ? "" : "s"}`,
      },
      {
        text: "Count characters with and without spaces",
        math: `${fmt(s.characters)} chars · ${fmt(s.charactersNoSpaces)} without spaces`,
      },
      {
        text: "Detect sentences and paragraphs",
        math: `${fmt(s.sentences)} sentence${s.sentences === 1 ? "" : "s"} · ${fmt(s.paragraphs)} paragraph${s.paragraphs === 1 ? "" : "s"} · ${fmt(s.lines)} line${s.lines === 1 ? "" : "s"}`,
      },
      {
        text: `Estimate reading (${READING_WPM} wpm) and speaking (${SPEAKING_WPM} wpm) time`,
        math: `read ${s.readingTime} · speak ${s.speakingTime}`,
      },
    ],
  };
}

export default function WordCounter() {
  const [text, setText] = useState(samples[0].text);
  const result = buildResult(text);
  const live = analyze(text);

  return (
    <div>
      <CalcPanel
        icon="type"
        title="Count words and characters"
        hint="Type or paste text. Counts and reading time update as you type."
        actions={<IconButton icon="eraser" label="Clear text" onClick={() => setText("")} />}
        result={<ResultPanel result={result} emptyText="Enter some text to see word and character counts." />}
      >
        <div>
          <label htmlFor="word-counter-input" className={fieldLabelCls}>
            Your text
          </label>
          <textarea
            id="word-counter-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your text here..."
            rows={10}
            className={`${fieldCls} resize-y text-base leading-relaxed`}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {live.characters.toLocaleString("en-US")} characters · {live.words.toLocaleString("en-US")} words ·{" "}
            {live.lines.toLocaleString("en-US")} lines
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

      <FormulaCards id="word-counter-formulas" title="How counting works" icon="type" items={formulas} />
    </div>
  );
}
