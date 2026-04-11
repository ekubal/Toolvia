"use client";

import { useState } from "react";

const WORDS = [
  "lorem","ipsum","dolor","sit","amet","consectetur","adipiscing","elit",
  "sed","do","eiusmod","tempor","incididunt","ut","labore","et","dolore",
  "magna","aliqua","enim","ad","minim","veniam","quis","nostrud",
  "exercitation","ullamco","laboris","nisi","aliquip","ex","ea","commodo",
  "consequat","duis","aute","irure","in","reprehenderit","voluptate",
  "velit","esse","cillum","fugiat","nulla","pariatur","excepteur","sint",
  "occaecat","cupidatat","non","proident","sunt","culpa","qui","officia",
  "deserunt","mollit","anim","id","est","laborum","habitant","morbi",
  "tristique","senectus","netus","malesuada","fames","ac","turpis","egestas",
  "pellentesque","eu","tincidunt","tortor","aliquam","faucibus","purus",
  "semper","eget","duis","tellus","urna","condimentum","mattis",
];

function randomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function generateSentence(minWords = 6, maxWords = 14): string {
  const len = minWords + Math.floor(Math.random() * (maxWords - minWords + 1));
  const words = Array.from({ length: len }, randomWord);
  return capitalize(words.join(" ")) + ".";
}

function generateParagraph(): string {
  const sentenceCount = 4 + Math.floor(Math.random() * 4);
  return Array.from({ length: sentenceCount }, () => generateSentence()).join(" ");
}

type Mode = "paragraphs" | "sentences" | "words";

export default function LoremIpsumGenerator() {
  const [mode, setMode] = useState<Mode>("paragraphs");
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  function generate() {
    let result: string;
    switch (mode) {
      case "paragraphs":
        result = Array.from({ length: count }, generateParagraph).join("\n\n");
        break;
      case "sentences":
        result = Array.from({ length: count }, () => generateSentence()).join(" ");
        break;
      case "words":
        result = Array.from({ length: count }, randomWord).join(" ");
        result = capitalize(result) + ".";
        break;
    }
    // Classic opening
    result = "Lorem ipsum dolor sit amet, " + result.slice(result.indexOf(" ", 1) + 1);
    setOutput(result);
  }

  function copy() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const modes: { value: Mode; label: string }[] = [
    { value: "paragraphs", label: "Paragraphs" },
    { value: "sentences", label: "Sentences" },
    { value: "words", label: "Words" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
          <div className="flex rounded-lg border border-gray-300">
            {modes.map((m) => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  mode === m.value
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:bg-gray-50"
                } first:rounded-l-lg last:rounded-r-lg`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="lorem-count" className="mb-1 block text-sm font-medium text-gray-700">Count</label>
          <input
            id="lorem-count"
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 rounded-lg border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <button
          onClick={generate}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Generate
        </button>
      </div>

      {output && (
        <div>
          <div className="mb-1 flex justify-end">
            <button
              onClick={copy}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
            >
              {copied ? "Copied!" : "Copy to clipboard"}
            </button>
          </div>
          <div className="max-h-80 overflow-auto rounded-lg bg-gray-50 p-4 text-sm leading-relaxed text-gray-700 whitespace-pre-line">
            {output}
          </div>
        </div>
      )}
    </div>
  );
}
