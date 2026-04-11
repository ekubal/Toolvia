"use client";

import { useState, useMemo } from "react";

function renderMarkdown(md: string): string {
  let html = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Code blocks
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto my-2"><code>$2</code></pre>');
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm text-pink-600">$1</code>');
  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="text-xl font-semibold mt-5 mb-2">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mt-6 mb-3">$1</h1>');
  // Bold / italic
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-indigo-600 underline" rel="noopener">$1</a>');
  // Unordered lists
  html = html.replace(/^[*-] (.+)$/gm, '<li class="ml-4 list-disc">$1</li>');
  // Ordered lists
  html = html.replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal">$1</li>');
  // Horizontal rule
  html = html.replace(/^---$/gm, '<hr class="my-4 border-gray-300"/>');
  // Blockquote
  html = html.replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-2">$1</blockquote>');
  // Paragraphs (double newlines)
  html = html.replace(/\n\n/g, '</p><p class="my-2">');
  // Single newlines to <br>
  html = html.replace(/\n/g, "<br/>");

  return `<p class="my-2">${html}</p>`;
}

const placeholder = `# Markdown Preview

Write your **markdown** here and see it rendered in *real time*.

## Features

- Headers (h1-h3)
- **Bold** and *italic*
- [Links](https://example.com)
- Lists (ordered and unordered)
- \`inline code\` and code blocks
- Blockquotes
- Horizontal rules

> This is a blockquote

\`\`\`javascript
const hello = "world";
console.log(hello);
\`\`\`

---

1. First item
2. Second item
3. Third item`;

export default function MarkdownPreview() {
  const [input, setInput] = useState(placeholder);
  const html = useMemo(() => renderMarkdown(input), [input]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div>
        <label htmlFor="markdown-input" className="mb-1 block text-sm font-medium text-gray-700">Markdown</label>
        <textarea
          id="markdown-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="h-96 w-full rounded-lg border border-gray-300 p-3 font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Preview</label>
        <div
          className="prose h-96 overflow-auto rounded-lg border border-gray-200 bg-white p-4 text-sm"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
