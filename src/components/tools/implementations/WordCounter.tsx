"use client";

import { useState } from "react";

function analyze(text: string) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { words: 0, characters: 0, charactersNoSpaces: 0, sentences: 0, paragraphs: 0, readingTime: "0 sec" };
  }
  const words = trimmed.split(/\s+/).length;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const sentences = (trimmed.match(/[.!?]+/g) || []).length || (trimmed.length > 0 ? 1 : 0);
  const paragraphs = trimmed.split(/\n\s*\n/).filter(Boolean).length || 1;
  const minutes = Math.floor(words / 200);
  const seconds = Math.round((words % 200) / (200 / 60));
  const readingTime = minutes > 0 ? `${minutes} min ${seconds} sec` : `${seconds} sec`;

  return { words, characters, charactersNoSpaces, sentences, paragraphs, readingTime };
}

export default function WordCounter() {
  const [text, setText] = useState("");
  const stats = analyze(text);

  const statItems = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.characters },
    { label: "No Spaces", value: stats.charactersNoSpaces },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Reading Time", value: stats.readingTime },
  ];

  return (
    <div>
      <div className="mb-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {statItems.map((item) => (
          <div key={item.label} className="rounded-lg bg-gray-50 p-3 text-center">
            <div className="text-xl font-bold text-indigo-600">{item.value}</div>
            <div className="text-xs text-gray-500">{item.label}</div>
          </div>
        ))}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        className="w-full rounded-lg border border-gray-300 p-4 text-sm leading-relaxed focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
        rows={10}
      />
    </div>
  );
}
