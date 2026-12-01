export type ToolCategory =
  | "text"
  | "developer"
  | "converter"
  | "generator"
  | "math";

export interface CategoryInfo {
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export interface Tool {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: ToolCategory;
  icon: string;
  keywords: string[];
  relatedSlugs: string[];
  /** "custom": the tool renders its own panels instead of the default card wrapper */
  layout?: "custom";
  faqs?: { q: string; a: string }[];
}

export const categories: Record<ToolCategory, CategoryInfo> = {
  text: {
    name: "Text Tools",
    description: "Analyze, format, and transform text",
    icon: "📝",
    slug: "text",
  },
  developer: {
    name: "Developer Tools",
    description: "Utilities for programmers and developers",
    icon: "💻",
    slug: "developer",
  },
  converter: {
    name: "Converters",
    description: "Convert between units and formats",
    icon: "🔄",
    slug: "converter",
  },
  generator: {
    name: "Generators",
    description: "Generate placeholder content and data",
    icon: "⚡",
    slug: "generator",
  },
  math: {
    name: "Math Tools",
    description: "Calculators and math utilities",
    icon: "🔢",
    slug: "math",
  },
};

export const tools: Tool[] = [
  // ── Text Tools ──
  {
    slug: "word-counter",
    name: "Word Counter",
    description: "Paste text and get live word, character, sentence, and paragraph counts plus reading and speaking time. Copy the full summary in one click.",
    longDescription: "Paste or type your text to get an instant breakdown of words, characters (with and without spaces), sentences, paragraphs, lines, and estimated reading and speaking time. Try sample texts, clear with one click, and copy a plain-text summary of every metric. Perfect for writers, students, speakers, and SEO professionals who need to meet specific length requirements. Everything runs in your browser.",
    category: "text",
    icon: "📊",
    keywords: ["word counter", "character counter", "text analysis", "word count", "reading time", "speaking time"],
    relatedSlugs: ["character-counter", "case-converter", "lorem-ipsum-generator"],
    layout: "custom",
    faqs: [
      {
        q: "What counts as a word?",
        a: "Anything separated by whitespace. \"Hello world\" is 2 words. Leading and trailing spaces are ignored, so empty input shows 0 words.",
      },
      {
        q: "How is reading time different from speaking time?",
        a: "Reading time assumes about 200 words per minute (typical silent reading). Speaking time assumes about 150 words per minute, a comfortable pace for presentations and scripts.",
      },
      {
        q: "How are sentences and paragraphs counted?",
        a: "Sentences are groups ending with ., !, or ?. Paragraphs are blocks separated by a blank line. Text without end punctuation still counts as one sentence; text without blank lines counts as one paragraph.",
      },
      {
        q: "Can I use this for SEO or social media limits?",
        a: "Yes. Check character count (with and without spaces) for meta descriptions, titles, and tweets, and word count for blog posts, essays, and briefs.",
      },
      {
        q: "Is my text sent anywhere?",
        a: "No. Counting runs entirely in your browser, so the text never leaves your device.",
      },
      {
        q: "Can I copy all the stats at once?",
        a: "Yes. Use the Copy button on the result panel to put a plain-text summary of every metric on your clipboard.",
      },
    ],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    description: "Paste any text and get it in nine cases at once, from Title Case to snake_case. Copy any format with one click.",
    longDescription: "Instantly convert your text to any case format: uppercase, lowercase, title case, sentence case, camelCase, PascalCase, snake_case, kebab-case, or CONSTANT_CASE. Every format updates live as you type and can be copied with one click. Handles accented letters and splits existing camelCase or snake_case names into words. Essential for developers and writers who need consistent text formatting.",
    category: "text",
    icon: "🔠",
    keywords: ["case converter", "uppercase", "lowercase", "title case", "camelcase", "snake case", "pascal case", "kebab case"],
    relatedSlugs: ["word-counter", "slug-generator"],
    layout: "custom",
    faqs: [
      {
        q: "What is the difference between Title Case and Sentence case?",
        a: "Title Case capitalises the first letter of every word (The Quick Brown Fox). Sentence case capitalises only the first word of each sentence (The quick brown fox), like normal prose.",
      },
      {
        q: "What is the difference between camelCase and PascalCase?",
        a: "Both join words without spaces and capitalise each new word. camelCase starts with a lowercase letter (userName), PascalCase starts with a capital (UserName).",
      },
      {
        q: "When should I use snake_case or kebab-case?",
        a: "snake_case is common for Python variables, database columns and file names. kebab-case is used in URLs, CSS class names and package names, because hyphens are easy to read in a browser address bar.",
      },
      {
        q: "Can I convert an existing variable name to another case?",
        a: "Yes. Paste a name like userProfileImageUrl or user_profile_image_url and the tool splits it into words, so you get user-profile-image-url, UserProfileImageUrl and every other format.",
      },
      {
        q: "Does the converter work with accented letters?",
        a: "Yes. Letters like é, ü, ł or ż are converted to upper or lower case correctly and are kept as part of the word in code styles.",
      },
      {
        q: "Is my text sent anywhere?",
        a: "No. The conversion runs entirely in your browser, so the text never leaves your device.",
      },
    ],
  },
  {
    slug: "text-reverser",
    name: "Text Reverser",
    description: "Reverse text by characters, words, or lines instantly.",
    longDescription: "Reverse any text by characters, words, or lines with one click. Useful for creating mirror text, reversing word order in sentences, or flipping the order of lines in lists and data. Simple, fast, and works with any language including Unicode.",
    category: "text",
    icon: "🔃",
    keywords: ["reverse text", "text reverser", "mirror text", "backward text"],
    relatedSlugs: ["case-converter", "find-and-replace"],
  },
  {
    slug: "slug-generator",
    name: "Slug Generator",
    description: "Convert any text into a clean, URL-friendly slug.",
    longDescription: "Transform any title, heading, or text into a clean URL slug. Automatically handles special characters, diacritics, and Unicode. Choose between hyphens or underscores as separators. Perfect for bloggers, developers, and anyone building SEO-friendly URLs.",
    category: "text",
    icon: "🔗",
    keywords: ["slug generator", "url slug", "url friendly", "permalink generator"],
    relatedSlugs: ["case-converter", "find-and-replace"],
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    description: "Remove duplicate lines from text with options for case sensitivity and trimming.",
    longDescription: "Paste your text and instantly remove duplicate lines. Configure case sensitivity and whitespace trimming to control how duplicates are detected. See exactly how many duplicates were removed. Great for cleaning up data, lists, log files, and CSV content.",
    category: "text",
    icon: "🧹",
    keywords: ["remove duplicates", "deduplicate", "unique lines", "clean text"],
    relatedSlugs: ["word-counter", "find-and-replace"],
  },
  {
    slug: "find-and-replace",
    name: "Find & Replace",
    description: "Find and replace text with support for regular expressions.",
    longDescription: "Powerful find and replace tool with full regex support. Search for patterns in your text and replace them instantly. Toggle case sensitivity and regular expression mode. Shows match count in real time. Perfect for batch text editing, data cleanup, and code refactoring.",
    category: "text",
    icon: "🔍",
    keywords: ["find and replace", "search replace", "regex replace", "text replace"],
    relatedSlugs: ["regex-tester", "remove-duplicate-lines"],
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    description: "Detailed character, word, line, and paragraph statistics for any text.",
    longDescription:
      "Paste text to see total characters, counts without whitespace, letters, digits, spaces, other symbols, words, sentences, paragraphs, and lines in a clear grid. Uses Unicode-aware letter and digit detection for international content.",
    category: "text",
    icon: "🔢",
    keywords: ["character count", "text statistics", "letter count", "paragraph count", "line count"],
    relatedSlugs: ["word-counter", "whitespace-remover"],
  },
  {
    slug: "number-to-words",
    name: "Number to Words",
    description: "Spell numbers in English, including negatives, decimals, and large magnitudes.",
    longDescription:
      "Convert numeric input into English words with support for negative values, decimal fractions read digit by digit after \"point\", and integers up to roughly 999 trillion. Helpful for checks, legal wording, and accessibility copy.",
    category: "text",
    icon: "🔤",
    keywords: ["number to words", "spell number", "english numbers", "amount in words"],
    relatedSlugs: ["text-repeater", "roman-numeral-converter"],
  },
  {
    slug: "text-sorter",
    name: "Text Sorter",
    description: "Sort lines alphabetically, by length, numerically, or shuffle randomly.",
    longDescription:
      "Paste a list and reorder lines A to Z, Z to A, shortest to longest or the reverse, by leading number, or shuffle. Toggle case-insensitive ordering and strip empty lines before sorting.",
    category: "text",
    icon: "📑",
    keywords: ["sort lines", "alphabetical sort", "shuffle lines", "text sort"],
    relatedSlugs: ["remove-duplicate-lines", "find-and-replace"],
  },
  {
    slug: "whitespace-remover",
    name: "Whitespace Remover",
    description: "Trim, collapse spaces, remove tabs, blank lines, or all spaces with live counts.",
    longDescription:
      "Paste messy text and toggle options for trimming ends, collapsing space runs, removing every space, dropping blank lines, and stripping tabs. See before/after character counts and copy the cleaned result in one click. Sample snippets help you try each option quickly.",
    category: "text",
    icon: "🧽",
    keywords: ["remove whitespace", "trim text", "collapse spaces", "remove blank lines"],
    relatedSlugs: ["character-counter", "find-and-replace"],
    layout: "custom",
    faqs: [
      {
        q: "What does trim do?",
        a: "It removes whitespace only from the start and end of the whole text. Spaces and newlines in the middle stay unless you enable other options.",
      },
      {
        q: "Collapse spaces vs remove all spaces?",
        a: "Collapse turns runs of spaces into a single space (\"a    b\" → \"a b\"). Remove all deletes every space character. When remove-all is on, collapse is disabled.",
      },
      {
        q: "Do tabs count as spaces?",
        a: "No. Use “Remove tab characters” separately. Collapse and remove-all only affect the regular space character (U+0020).",
      },
      {
        q: "Will this change my line breaks?",
        a: "Only if you enable “Remove blank lines”, which drops lines that are empty or only whitespace. Other options keep your line structure.",
      },
      {
        q: "Is my text uploaded?",
        a: "No. Cleaning runs entirely in your browser.",
      },
    ],
  },
  {
    slug: "text-repeater",
    name: "Text Repeater",
    description: "Repeat text many times with newline, space, comma, or custom separators.",
    longDescription:
      "Enter a snippet, choose how many copies you need (up to 10000), and pick a separator such as newline, space, comma, or your own string. Copy the combined result and see the total output length in characters.",
    category: "text",
    icon: "🔁",
    keywords: ["repeat text", "duplicate string", "bulk text", "separator"],
    relatedSlugs: ["lorem-ipsum-generator", "number-to-words"],
  },
  {
    slug: "upside-down-text",
    name: "Upside Down Text",
    description: "Flip text with Unicode upside-down letters and reverse for physical flipping.",
    longDescription:
      "Map letters, digits, and common punctuation to upside-down Unicode characters, then reverse the string so it reads correctly when you rotate the page. Copy the result for social posts or playful messages.",
    category: "text",
    icon: "🙃",
    keywords: ["upside down text", "flip text", "unicode flip", "fun text"],
    relatedSlugs: ["text-reverser", "strikethrough-text"],
  },
  {
    slug: "strikethrough-text",
    name: "Strikethrough Text",
    description: "Apply Unicode combining strikethrough, underline, or slash overlay to each character.",
    longDescription:
      "Generate styled text with combining characters U+0336, U+0332 and U+0338 after each glyph. See all three variants live, copy any one with a click, and try sample phrases. Appearance depends on fonts; newlines stay unmarked so multi-line lists still work.",
    category: "text",
    icon: "✂️",
    keywords: ["strikethrough unicode", "combining character", "fancy text", "line through text"],
    relatedSlugs: ["upside-down-text", "small-text-generator"],
    layout: "custom",
    faqs: [
      {
        q: "How does Unicode strikethrough work?",
        a: "The tool inserts a combining character (U+0336) after each letter or digit. The mark draws through the previous glyph. It is plain text, not HTML or markdown formatting.",
      },
      {
        q: "Will this work on Discord, Twitter or Slack?",
        a: "Often yes, because those apps accept Unicode. Results depend on the font they use. If a platform strips combining marks, the text will look normal again.",
      },
      {
        q: "Why do some letters look uneven?",
        a: "Combining overlays sit relative to each glyph's box. Wide, narrow or emoji characters may look inconsistent. That is a font limitation, not a bug in the generator.",
      },
      {
        q: "What happens to new lines?",
        a: "Line breaks (\\n and \\r) are left unmarked so your paragraphs and lists keep their structure when you paste.",
      },
      {
        q: "Can I use underline or slash instead?",
        a: "Yes. The tool also builds combining underline (U+0332) and slash overlay (U+0338). Copy whichever variant you need.",
      },
      {
        q: "Does my text leave the browser?",
        a: "No. Conversion runs locally. Nothing you type is uploaded.",
      },
    ],
  },
  {
    slug: "small-text-generator",
    name: "Small Text Generator",
    description: "Unicode superscript and subscript versions of your text with copy buttons.",
    longDescription:
      "Convert supported letters and digits to modifier superscript or subscript Unicode. Characters without a dedicated code point stay normal and are listed so you know what did not change.",
    category: "text",
    icon: "ᵀˢ",
    keywords: ["superscript text", "subscript unicode", "small caps unicode", "tiny text"],
    relatedSlugs: ["case-converter", "strikethrough-text"],
  },

  // ── Developer Tools ──
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    description: "Format, validate, and beautify JSON data with syntax highlighting.",
    longDescription: "Paste your JSON data to instantly format it with proper indentation, validate its syntax, and identify errors with helpful messages. Supports minification, copy-to-clipboard, and handles large JSON files. Essential for developers working with APIs and data.",
    category: "developer",
    icon: "{ }",
    keywords: ["json formatter", "json validator", "json beautifier", "json pretty print"],
    relatedSlugs: ["base64-encode-decode", "url-encode-decode"],
  },
  {
    slug: "base64-encode-decode",
    name: "Base64 Encode / Decode",
    description: "Encode text to Base64 or decode Base64 strings back to text.",
    longDescription: "Encode any text to Base64 format or decode Base64 strings back to readable text. Handles UTF-8 characters including emojis and special symbols. Useful for developers working with data encoding, email attachments, data URIs, and API authentication tokens.",
    category: "developer",
    icon: "🔐",
    keywords: ["base64 encode", "base64 decode", "base64 converter", "encoding"],
    relatedSlugs: ["url-encode-decode", "hash-generator"],
  },
  {
    slug: "url-encode-decode",
    name: "URL Encode / Decode",
    description: "Encode or decode URL components and full URLs.",
    longDescription: "Encode special characters in URLs using percent-encoding or decode percent-encoded strings back to readable text. Supports both component encoding (for query parameters) and full URL encoding. Essential for web developers working with APIs, query strings, and URL manipulation.",
    category: "developer",
    icon: "🌐",
    keywords: ["url encode", "url decode", "percent encoding", "urlencode"],
    relatedSlugs: ["base64-encode-decode", "json-formatter"],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    description: "Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text.",
    longDescription: "Generate cryptographic hashes from any text input using SHA-1, SHA-256, SHA-384, and SHA-512 algorithms. Uses the Web Crypto API for secure, client-side hashing - your data never leaves the browser. Useful for verifying file integrity, generating checksums, and security applications.",
    category: "developer",
    icon: "#️⃣",
    keywords: ["hash generator", "sha256", "sha512", "sha1", "checksum", "hash function"],
    relatedSlugs: ["base64-encode-decode", "password-generator"],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description: "Test regular expressions with real-time matching and group highlighting.",
    longDescription: "Write and test regular expressions with instant visual feedback. See all matches highlighted in real time, with support for global, case-insensitive, multiline, and dotall flags. Displays match details including index positions and capture groups. An essential tool for developers and data analysts.",
    category: "developer",
    icon: "🎯",
    keywords: ["regex tester", "regular expression", "regex validator", "pattern matching"],
    relatedSlugs: ["find-and-replace", "json-formatter"],
  },
  {
    slug: "markdown-preview",
    name: "Markdown Preview",
    description: "Write Markdown and see a live rendered preview side by side.",
    longDescription: "Write or paste Markdown in the editor and see it rendered in real time. Supports headers, bold, italic, links, lists, code blocks, inline code, blockquotes, and horizontal rules. Perfect for drafting README files, documentation, blog posts, and GitHub content.",
    category: "developer",
    icon: "📑",
    keywords: ["markdown preview", "markdown editor", "markdown renderer", "md preview"],
    relatedSlugs: ["word-counter", "json-formatter"],
  },

  // ── Converters ──
  {
    slug: "color-converter",
    name: "Color Converter",
    description: "Convert colors between HEX, RGB, and HSL with a live swatch and one-click copy.",
    longDescription:
      "Switch input mode between HEX, RGB and HSL. See a live preview swatch and copy-ready CSS values for every format. Sample chips, #RGB shorthand support and format notes make it quick for designers and front-end developers.",
    category: "converter",
    icon: "🎨",
    keywords: ["color converter", "hex to rgb", "rgb to hsl", "color picker", "css colors"],
    relatedSlugs: ["css-gradient-generator", "data-storage-converter"],
    layout: "custom",
    faqs: [
      {
        q: "What HEX formats are supported?",
        a: "Full six-digit values like #6366f1, with or without the #. Three-digit shorthand such as #f0a expands to #ff00aa.",
      },
      {
        q: "Why does HSL sometimes change the HEX slightly?",
        a: "HSL uses rounded percentages. Converting HSL → RGB → HEX can differ by one channel from the original HEX. RGB ↔ HEX stays exact.",
      },
      {
        q: "Can I copy CSS-ready values?",
        a: "Yes. Each result card copies HEX, rgb(...) or hsl(...) so you can paste straight into CSS or design tools.",
      },
      {
        q: "Does this include alpha / opacity?",
        a: "Not yet. The converter focuses on opaque HEX, RGB and HSL. Add alpha in CSS with / a or rgba() when you need transparency.",
      },
      {
        q: "Is my color data uploaded?",
        a: "No. Conversion runs entirely in your browser.",
      },
    ],
  },
  {
    slug: "temperature-converter",
    name: "Temperature Converter",
    description: "Convert temperatures between Celsius, Fahrenheit, and Kelvin instantly.",
    longDescription: "Enter a temperature value and convert between Celsius (°C), Fahrenheit (°F), and Kelvin (K) in real time. See all conversions at once with precise results. Includes common reference points and formulas for educational use.",
    category: "converter",
    icon: "🌡️",
    keywords: ["temperature converter", "celsius to fahrenheit", "fahrenheit to celsius", "kelvin converter"],
    relatedSlugs: ["length-converter", "weight-converter"],
  },
  {
    slug: "length-converter",
    name: "Length Converter",
    description: "Convert between millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles.",
    longDescription: "Convert any length or distance value between metric and imperial units instantly. Supports millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles. See all conversions at once with precision up to 6 decimal places.",
    category: "converter",
    icon: "📏",
    keywords: ["length converter", "distance converter", "meters to feet", "km to miles", "unit converter"],
    relatedSlugs: ["weight-converter", "speed-converter"],
  },
  {
    slug: "weight-converter",
    name: "Weight Converter",
    description: "Convert between grams, kilograms, pounds, ounces, stones, and metric tons.",
    longDescription: "Convert weight and mass values between metric and imperial units. Supports milligrams, grams, kilograms, metric tons, ounces, pounds, and stones. All conversions update in real time as you type, with precision up to 6 decimal places.",
    category: "converter",
    icon: "⚖️",
    keywords: ["weight converter", "mass converter", "kg to lbs", "pounds to kilograms"],
    relatedSlugs: ["length-converter", "bmi-calculator"],
  },
  {
    slug: "data-storage-converter",
    name: "Data Storage Converter",
    description: "Convert between bytes, KB/MB/GB and KiB/MiB/GiB with binary or decimal modes.",
    longDescription:
      "Convert digital storage between bytes and larger units. Switch Binary (IEC, 1024 — KiB, MiB, GiB) for what operating systems usually show, or Decimal (SI, 1000 — KB, MB, GB) for how drives are often marketed. Every unit updates live with one-click copy, plus a clear explanation of why the two systems disagree.",
    category: "converter",
    icon: "💾",
    keywords: ["data storage converter", "bytes to gb", "mb to gb", "kib to mb", "file size converter", "gib to gb"],
    relatedSlugs: ["speed-converter", "base-converter"],
    layout: "custom",
    faqs: [
      {
        q: "What is the difference between MB and MiB?",
        a: "MB (megabyte) is usually 1000×1000 bytes in the decimal (SI) system. MiB (mebibyte) is always 1024×1024 bytes in the binary (IEC) system. A 700 MiB file is larger than a 700 MB (SI) file.",
      },
      {
        q: "Why does my 1 TB drive show less space in Windows?",
        a: "Manufacturers often use decimal TB (1000⁴ bytes). Windows reports binary GiB/TiB (1024-based). 1 TB ≈ 0.91 TiB, so the OS shows a smaller number for the same capacity.",
      },
      {
        q: "Which mode should I use?",
        a: "Use Binary for RAM, OS file sizes and most developer tools. Use Decimal when matching hard-drive or marketing labels that say GB/TB without the “i”.",
      },
      {
        q: "Does this convert bits or Mbps?",
        a: "No. It converts byte-based storage units only. Network speeds in Mbps are bits per second; divide by 8 to get megabytes per second before comparing to file sizes.",
      },
      {
        q: "Can I copy a converted value?",
        a: "Yes. Each unit card has a copy button that puts the formatted amount and unit on your clipboard.",
      },
      {
        q: "Is my input uploaded?",
        a: "No. All conversion runs in your browser.",
      },
    ],
  },
  {
    slug: "speed-converter",
    name: "Speed Converter",
    description: "Convert between m/s, km/h, mph, knots, ft/s, and Mach with live copy cards.",
    longDescription:
      "Enter a speed, pick the source unit, and see meters per second, km/h, mph, knots, ft/s and Mach update together. Copy any value in one click. Mach uses an approximate sea-level speed of sound (343 m/s). Handy for driving, aviation, sailing and physics.",
    category: "converter",
    icon: "🏎️",
    keywords: ["speed converter", "mph to kmh", "knots to mph", "velocity converter", "mach converter"],
    relatedSlugs: ["length-converter", "fuel-cost-calculator"],
    layout: "custom",
    faqs: [
      {
        q: "How do I convert km/h to m/s?",
        a: "Divide by 3.6. 100 km/h is about 27.78 m/s. The converter does this automatically when you pick km/h as the source.",
      },
      {
        q: "How accurate is Mach?",
        a: "This tool uses ≈343 m/s (about 20°C at sea level). The real speed of sound changes with temperature and altitude, so treat Mach as an approximation.",
      },
      {
        q: "What is a knot?",
        a: "One knot is one nautical mile per hour, about 1.852 km/h. It is standard in aviation and maritime navigation.",
      },
      {
        q: "Can I copy a converted value?",
        a: "Yes. Each unit card has a copy button that puts the number and unit on your clipboard.",
      },
      {
        q: "Is conversion done on a server?",
        a: "No. Everything runs in your browser.",
      },
    ],
  },
  {
    slug: "timezone-converter",
    name: "Time Zone Converter",
    description: "Convert date and time between 15 major time zones worldwide.",
    longDescription: "Select a date, time, and source timezone to see the equivalent time in 15 major time zones around the world. Covers UTC, US time zones, European cities, Asian hubs, and Oceania. Automatically handles daylight saving time transitions using the browser's Intl API.",
    category: "converter",
    icon: "🕐",
    keywords: ["timezone converter", "time zone", "world clock", "time conversion", "utc converter"],
    relatedSlugs: ["temperature-converter", "speed-converter"],
  },
  {
    slug: "aspect-ratio-calculator",
    name: "Aspect Ratio Calculator",
    description: "Simplify display ratios, apply presets, or compute a missing width or height from a ratio.",
    longDescription:
      "Enter width and height to get a reduced ratio (for example 1920 by 1080 to 16 to 9) plus a decimal width-to-height value. Switch to ratio mode to fix one side when you know the other and the ratio. Includes one-click presets for 16 to 9, 4 to 3, 1 to 1, 21 to 9, and 9 to 16.",
    category: "converter",
    icon: "📐",
    keywords: ["aspect ratio", "16:9", "resolution", "video ratio", "display ratio"],
    relatedSlugs: ["length-converter", "area-converter"],
  },
  {
    slug: "shoe-size-converter",
    name: "Shoe Size Converter",
    description: "Convert shoe sizes between US men, US women, EU, UK, and Japan (cm) with a clear grid.",
    longDescription:
      "Pick a sizing system, enter your size, and see live equivalents for US men, US women, EU, UK and Japanese cm. Quick size chips, one-click copy and chart notes included. Uses a retail-style table with linear interpolation between rows. Fit still varies by brand.",
    category: "converter",
    icon: "👟",
    keywords: ["shoe size", "us to eu shoe", "uk shoe size", "jp cm shoe", "size chart"],
    relatedSlugs: ["length-converter", "weight-converter"],
    layout: "custom",
    faqs: [
      {
        q: "How accurate is the conversion?",
        a: "It follows a common retail chart with interpolation between listed sizes. Brands often run large or small, so treat the result as a starting point and check the maker’s own chart when you can.",
      },
      {
        q: "What is JP (cm)?",
        a: "Japanese shoe sizes are based on approximate foot length in centimetres (similar to Mondopoint). Measuring heel to toe gives a better match than guessing from US/EU alone.",
      },
      {
        q: "Do half sizes work?",
        a: "Yes. Values between chart rows are interpolated so EU, UK and JP stay in proportion to your input.",
      },
      {
        q: "US Men vs US Women?",
        a: "US women’s sizes are typically about 1.5 higher than men’s for the same last. Pick the system that matches the label on your shoes.",
      },
      {
        q: "Is anything uploaded?",
        a: "No. Conversion runs in your browser only.",
      },
    ],
  },
  {
    slug: "cooking-converter",
    name: "Cooking Unit Converter",
    description: "Convert kitchen volume and weight units, plus cup weights for common ingredients.",
    longDescription:
      "Convert between cups, tablespoons, teaspoons, milliliters, liters, fluid ounces, pints, quarts, and US gallons. Convert grams, ounces, and pounds. Includes approximate grams per US cup for flour, sugars, butter, oats, rice, water, and milk to help with baking.",
    category: "converter",
    icon: "🥄",
    keywords: ["cooking converter", "cup to ml", "tbsp to tsp", "grams per cup", "kitchen units"],
    relatedSlugs: ["weight-converter", "volume-converter"],
  },
  {
    slug: "fuel-cost-calculator",
    name: "Fuel Cost Calculator",
    description: "Estimate how much fuel a trip needs and what it costs, in miles and mpg or kilometers and liters.",
    longDescription:
      "Enter distance, vehicle efficiency, and fuel price. US mode uses miles, miles per gallon, and price per gallon. Metric mode uses kilometers, liters per 100 km or km per liter, and price per liter. Outputs total fuel needed and total cost for the trip.",
    category: "math",
    icon: "⛽",
    keywords: ["fuel cost", "gas calculator", "mpg cost", "l per 100km", "trip fuel"],
    relatedSlugs: ["length-converter", "percentage-calculator"],
    layout: "custom",
    faqs: [
      {
        q: "How do I calculate the fuel cost of a trip?",
        a: "Work out how much fuel the trip needs, then multiply it by the fuel price. A 300-mile trip at 30 mpg needs 300 ÷ 30 = 10 gallons; at $3.50 per gallon it costs $35.",
      },
      {
        q: "How do I convert mpg to L/100 km?",
        a: "Divide 235.21 by the mpg figure. 30 mpg (US) is about 235.21 ÷ 30 = 7.8 L/100 km. The same formula works the other way: 235.21 ÷ L/100 km gives mpg.",
      },
      {
        q: "What is the difference between L/100 km and km/L?",
        a: "L/100 km says how many liters a car burns over 100 km, so lower is better. km/L says how far a car goes on one liter, so higher is better. 7 L/100 km equals about 14.3 km/L.",
      },
      {
        q: "How do I calculate the cost of a round trip?",
        a: "Double the one-way distance before entering it. A 150-mile drive each way is a 300-mile round trip.",
      },
      {
        q: "How do I split the fuel cost between passengers?",
        a: "Divide the trip cost by the number of people sharing it. A $35 trip shared by 4 people costs $8.75 each.",
      },
      {
        q: "Why is my real fuel cost higher than the estimate?",
        a: "Official efficiency figures are measured in ideal conditions. Traffic, high speeds, air conditioning, cargo and cold weather can raise consumption by 10–30%.",
      },
    ],
  },
  {
    slug: "electricity-cost-calculator",
    name: "Electricity Cost Calculator",
    description: "Estimate kWh and daily to yearly cost from wattage, hours per day, and price per kWh.",
    longDescription:
      "Enter device wattage, average hours of use per day, and your electricity rate per kilowatt-hour. See a step-by-step breakdown of daily energy and cost, plus weekly, monthly and yearly totals at the same usage pattern. Quick-pick chips cover common wattages, hours and rates.",
    category: "math",
    icon: "💡",
    keywords: ["electricity cost", "kwh calculator", "watt cost", "energy bill", "power cost"],
    relatedSlugs: ["percentage-calculator", "fuel-cost-calculator"],
    layout: "custom",
    faqs: [
      {
        q: "How do I calculate electricity cost from watts?",
        a: "Multiply watts by hours of use, divide by 1000 to get kWh, then multiply by your price per kWh. A 100 W device for 8 hours uses 0.8 kWh; at 0.16 per kWh that costs 0.128 per day.",
      },
      {
        q: "Where do I find my price per kWh?",
        a: "Check your electricity bill or utility portal. Many bills list a rate in your currency per kWh. If you pay a flat monthly fee, divide that fee by the kWh used in the period for an approximate average rate.",
      },
      {
        q: "Should I enter 24 hours for a fridge?",
        a: "Only if the compressor truly runs all day. Most appliances cycle on and off. Use the average hours the device draws power, or use the nameplate wattage with a typical duty cycle (for example 8–12 hours for many fridges).",
      },
      {
        q: "Why is the monthly total based on 30 days?",
        a: "Thirty days is a simple average month. For a calendar month use that month's day count, or scale the daily figure by 365 ÷ 12 ≈ 30.4 for a yearly average month.",
      },
      {
        q: "Does currency matter?",
        a: "No. Enter the numeric price per kWh in whatever currency you use. The calculator multiplies kWh by that number; the result is in the same currency.",
      },
      {
        q: "Is my data sent to a server?",
        a: "No. All calculations run in your browser. Nothing about your wattage, hours or rates is uploaded.",
      },
    ],
  },
  {
    slug: "area-converter",
    name: "Area Converter",
    description: "Convert between metric and imperial area units including acres and hectares.",
    longDescription:
      "Enter a value and source unit to see all other units at once: square millimeters through square kilometers, square inches, square feet, square yards, acres, hectares, and square miles. Handy for land, floor plans, and science.",
    category: "converter",
    icon: "⬛",
    keywords: ["area converter", "acres to hectares", "sq ft to sq m", "square miles"],
    relatedSlugs: ["length-converter", "volume-converter"],
  },
  {
    slug: "volume-converter",
    name: "Volume Converter",
    description: "Convert milliliters, liters, cubic meters, and US cups through gallons in one view.",
    longDescription:
      "Enter a volume and pick a source unit to populate every other unit in the list: milliliters, liters, cubic meters, US teaspoons, tablespoons, fluid ounces, cups, pints, quarts, and gallons. All values derive from standard US liquid definitions.",
    category: "converter",
    icon: "🧪",
    keywords: ["volume converter", "ml to cups", "liters to gallons", "fluid ounces"],
    relatedSlugs: ["cooking-converter", "length-converter"],
  },
  {
    slug: "pressure-converter",
    name: "Pressure Converter",
    description: "Convert pascal, kilopascal, bar, psi, atmosphere, mmHg, and inHg in one step.",
    longDescription:
      "Enter pressure in any supported unit to see the rest: Pascal, kilopascal, bar, pounds per square inch, standard atmosphere, millimeters of mercury (torr), and inches of mercury. Useful for weather, HVAC, tires, and lab work.",
    category: "converter",
    icon: "🎈",
    keywords: ["pressure converter", "psi to bar", "kpa to atm", "mmhg", "inhg"],
    relatedSlugs: ["temperature-converter", "length-converter"],
  },

  // ── Generators ──
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    description: "Generate placeholder text in paragraphs, sentences, or words.",
    longDescription: "Generate Lorem Ipsum placeholder text for your designs, mockups, and layouts. Choose between paragraphs, sentences, or words, and specify exactly how much text you need. Includes one-click copy and starts with the classic 'Lorem ipsum dolor sit amet' opening.",
    category: "generator",
    icon: "📄",
    keywords: ["lorem ipsum", "placeholder text", "dummy text", "filler text generator"],
    relatedSlugs: ["word-counter", "password-generator"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    description: "Generate strong, random passwords with customizable length and character sets.",
    longDescription: "Generate cryptographically secure random passwords using the Web Crypto API. Customize length (4-64 characters) and choose which character sets to include: lowercase, uppercase, numbers, and symbols. Includes a real-time password strength meter. Your passwords are generated entirely in the browser.",
    category: "generator",
    icon: "🔑",
    keywords: ["password generator", "random password", "secure password", "strong password"],
    relatedSlugs: ["uuid-generator", "hash-generator"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    description: "Generate random v4 UUIDs with options for uppercase and no-dash format.",
    longDescription: "Generate one or many cryptographically random UUID v4 identifiers. Options for uppercase formatting and removing dashes. Generate up to 100 UUIDs at once with individual or bulk copy-to-clipboard. Uses the native crypto.randomUUID() API for true randomness.",
    category: "generator",
    icon: "🆔",
    keywords: ["uuid generator", "guid generator", "random uuid", "unique id"],
    relatedSlugs: ["password-generator", "random-number-generator"],
  },
  {
    slug: "random-number-generator",
    name: "Random Number Generator",
    description: "Generate random numbers with customizable range, count, and uniqueness.",
    longDescription: "Generate one or many random numbers within a custom range. Set minimum and maximum values, generate multiple numbers at once, and optionally enforce uniqueness (no repeats). Perfect for lotteries, random sampling, games, and statistical applications.",
    category: "generator",
    icon: "🎲",
    keywords: ["random number generator", "rng", "random picker", "number randomizer"],
    relatedSlugs: ["uuid-generator", "password-generator"],
  },

  // ── Math Tools ──
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    description: "Five calculators in one. Pick a calculation, enter two numbers and see the result as you type.",
    longDescription: "Five percentage calculators in one: work out a discounted price, find what X% of Y is, find what percentage X is of Y, calculate the percentage change between two values, and reverse a percentage to get the amount before tax or a markup. Results update in real time as you type. Covers the most common percentage calculations for school, business, and everyday use.",
    category: "math",
    icon: "%",
    keywords: ["percentage calculator", "percent calculator", "percentage change", "percent of", "discount calculator", "reverse percentage"],
    relatedSlugs: ["bmi-calculator", "compound-interest-calculator"],
    layout: "custom",
    faqs: [
      {
        q: "How do I calculate X% of a number?",
        a: "Multiply the number by the percentage and divide by 100. For example, 15% of 200 is 200 × 15 ÷ 100 = 30.",
      },
      {
        q: "How do I calculate a discounted price?",
        a: "Multiply the original price by (1 − discount ÷ 100). A $349 item with 30% off costs 349 × 0.7 = $244.30, so you save $104.70.",
      },
      {
        q: "Are two 20% discounts the same as 40% off?",
        a: "No. The second discount applies to the already reduced price: $100 → $80 → $64, which is 36% off in total.",
      },
      {
        q: "How do I find what percent one number is of another?",
        a: "Divide the value by the total and multiply by 100. Scoring 18 out of 24 gives 18 ÷ 24 × 100 = 75%.",
      },
      {
        q: "How do I calculate percentage change?",
        a: "Subtract the old value from the new one, divide by the old value and multiply by 100. A price going from $80 to $92 is a (92 − 80) ÷ 80 × 100 = 15% increase.",
      },
      {
        q: "How do I find the price before tax or a markup?",
        a: "Divide the final amount by (1 + percentage ÷ 100). $1,080 including 8% tax was $1,080 ÷ 1.08 = $1,000 before tax.",
      },
      {
        q: "What is the difference between a percent and a percentage point?",
        a: "A rate rising from 5% to 6% grew by 1 percentage point, but by 20% in relative terms.",
      },
    ],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    description: "Calculate your Body Mass Index with metric or imperial units.",
    longDescription: "Calculate your Body Mass Index (BMI) using metric (kg/cm) or imperial (lb/ft/in) units. See your BMI category at a glance with a color-coded result and a complete reference table of WHO BMI categories. A simple health screening tool for adults.",
    category: "math",
    icon: "🏋️",
    keywords: ["bmi calculator", "body mass index", "bmi chart", "health calculator"],
    relatedSlugs: ["percentage-calculator", "weight-converter"],
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    description: "Calculate compound interest with customizable principal, rate, frequency, and time.",
    longDescription:
      "Enter your principal amount, annual interest rate, compounding frequency (monthly, quarterly, or yearly), and time period to see your investment grow. View the final balance, total interest earned, effective annual rate, and a year-by-year breakdown table. Essential for savings planning, investment comparisons, and financial education.",
    category: "math",
    icon: "💰",
    keywords: ["compound interest calculator", "investment calculator", "interest rate", "savings calculator", "compound growth"],
    relatedSlugs: ["percentage-calculator", "bmi-calculator"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    description: "Calculate your exact age in years, months, days, and more from your date of birth.",
    longDescription:
      "Enter your date of birth to see your exact age broken down into years, months, and days. Also shows total days, weeks, and months lived, a countdown to your next birthday, and your zodiac sign. Supports calculating age as of any date, not just today.",
    category: "math",
    icon: "🎂",
    keywords: ["age calculator", "birthday calculator", "how old am I", "date of birth calculator", "age in days"],
    relatedSlugs: ["date-calculator", "percentage-calculator"],
  },
  {
    slug: "date-calculator",
    name: "Date Calculator",
    description: "Calculate days between two dates or add/subtract days from a date.",
    longDescription:
      "Two calculators in one: find the exact number of days, weeks, months, and years between any two dates (including business days), or add and subtract days from a starting date to find the result. Perfect for project planning, deadline tracking, and everyday date math.",
    category: "math",
    icon: "📅",
    keywords: ["date calculator", "days between dates", "date difference", "add days to date", "business days calculator"],
    relatedSlugs: ["age-calculator", "compound-interest-calculator"],
  },

  {
    slug: "loan-calculator",
    name: "Loan Calculator",
    description: "Calculate monthly payments, total interest, and view a full amortization schedule.",
    longDescription:
      "Enter your loan amount, annual interest rate, and term to calculate monthly payments instantly. View total payment and total interest at a glance, plus a complete month-by-month amortization schedule showing principal, interest, and remaining balance. Works for mortgages, auto loans, personal loans, and student loans.",
    category: "math",
    icon: "🏠",
    keywords: ["loan calculator", "mortgage calculator", "amortization", "monthly payment", "interest calculator"],
    relatedSlugs: ["compound-interest-calculator", "percentage-calculator"],
  },
  {
    slug: "calorie-calculator",
    name: "Calorie Calculator",
    description: "Estimate daily calorie needs based on age, gender, weight, height, and activity level.",
    longDescription:
      "Calculate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) using the Mifflin-St Jeor equation. Supports metric and imperial units. See calorie targets for maintenance, weight loss, and weight gain, along with suggested macronutrient splits for protein, carbs, and fat.",
    category: "math",
    icon: "🍎",
    keywords: ["calorie calculator", "tdee calculator", "bmr calculator", "daily calories", "macro calculator"],
    relatedSlugs: ["bmi-calculator", "percentage-calculator"],
  },
  {
    slug: "tip-calculator",
    name: "Tip Calculator",
    description: "Calculate tips and split bills evenly between any number of people.",
    longDescription:
      "Enter your bill amount, choose a tip percentage from quick presets (10%-25%) or enter a custom amount, and optionally split between multiple people. See the tip amount, total bill, and per-person amounts update in real time. Simple, fast, and useful for dining out.",
    category: "math",
    icon: "💵",
    keywords: ["tip calculator", "bill splitter", "gratuity calculator", "split bill", "restaurant tip"],
    relatedSlugs: ["percentage-calculator", "loan-calculator"],
  },
  {
    slug: "salary-calculator",
    name: "Salary Calculator",
    description: "Convert between annual, monthly, weekly, and hourly pay using your work schedule.",
    longDescription:
      "Enter any one salary figure (annual, monthly, weekly, or hourly) and see the rest update automatically. Set hours per week and weeks per year so hourly and weekly figures match how you work. Ideal for job offers, freelancing rates, and budgeting.",
    category: "math",
    icon: "💼",
    keywords: ["salary calculator", "hourly to annual", "annual to hourly", "pay converter", "wage calculator"],
    relatedSlugs: ["tip-calculator", "loan-calculator"],
  },
  {
    slug: "roi-calculator",
    name: "ROI Calculator",
    description: "Compute return on investment, annualized return, and profit or loss over time.",
    longDescription:
      "Enter initial investment, final value, and time in years to see total ROI percentage, CAGR-style annualized return, and absolute profit or loss. Useful for comparing investments and tracking portfolio performance.",
    category: "math",
    icon: "📈",
    keywords: ["roi calculator", "return on investment", "cagr calculator", "investment return", "profit calculator"],
    relatedSlugs: ["compound-interest-calculator", "inflation-calculator"],
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    description: "Find the sale price and savings from an original price and discount percentage.",
    longDescription:
      "Enter an original price and percent off to see what you pay, how much you save, and a step-by-step breakdown. Quick chips cover common prices and discounts from 5% to 50%. Built for shopping, retail math and promotions. For other percentage problems, use the Percentage Calculator.",
    category: "math",
    icon: "🏷️",
    keywords: ["discount calculator", "sale price", "percent off", "savings calculator", "markdown calculator"],
    relatedSlugs: ["percentage-calculator", "sales-tax-calculator"],
    layout: "custom",
    faqs: [
      {
        q: "How do I calculate a discount?",
        a: "Multiply the original price by the discount percent, divide by 100 to get savings, then subtract from the original price. A $99.99 item at 20% off costs $79.99 and saves $20.00.",
      },
      {
        q: "Does currency matter?",
        a: "No. Enter the numeric price; the result uses the same units. The calculator does not add a currency symbol so it works for any locale.",
      },
      {
        q: "What if I have two discounts in a row?",
        a: "Apply them one after another to the current price. 20% then 10% off $100 is $80, then $72 — not a flat 30% ($70).",
      },
      {
        q: "How is this different from the Percentage Calculator?",
        a: "This tool focuses on sale price and savings with shopping-oriented chips and steps. The Percentage Calculator covers five broader modes (including discount) for school and general math.",
      },
      {
        q: "Is my data uploaded?",
        a: "No. All math runs in your browser.",
      },
    ],
  },
  {
    slug: "markup-calculator",
    name: "Markup Calculator",
    description: "Calculate selling price and margin from cost and markup, or reverse-engineer from prices.",
    longDescription:
      "Forward mode: enter cost and markup on cost to get selling price and profit margin percentage. Reverse mode: enter cost and selling price to get markup percentage and margin. Built for retail, wholesale, and product pricing.",
    category: "math",
    icon: "📊",
    keywords: ["markup calculator", "margin calculator", "cost plus pricing", "selling price", "retail markup"],
    relatedSlugs: ["discount-calculator", "break-even-calculator"],
  },
  {
    slug: "sales-tax-calculator",
    name: "Sales Tax Calculator",
    description: "Add sales tax to a pre-tax amount with common US rate presets.",
    longDescription:
      "Enter a pre-tax amount and tax rate to see tax owed and the total with tax. One-tap presets list typical combined US sales tax examples (rates vary by state and locality). Straightforward checkout and expense math.",
    category: "math",
    icon: "🧾",
    keywords: ["sales tax calculator", "tax calculator", "vat calculator", "total with tax", "checkout calculator"],
    relatedSlugs: ["discount-calculator", "tip-calculator"],
  },
  {
    slug: "savings-goal-calculator",
    name: "Savings Goal Calculator",
    description: "Estimate how many months to reach a savings goal with contributions and interest.",
    longDescription:
      "Set a target balance, what you have now, a monthly contribution, and an annual interest rate. Uses an end-of-month compound model to estimate months until you reach the goal and shows a simple text progress bar toward the target.",
    category: "math",
    icon: "🎯",
    keywords: ["savings goal", "how long to save", "monthly savings calculator", "emergency fund calculator", "compound savings"],
    relatedSlugs: ["compound-interest-calculator", "loan-calculator"],
  },
  {
    slug: "break-even-calculator",
    name: "Break-Even Calculator",
    description: "Find break-even units and revenue from fixed costs, variable cost, and price.",
    longDescription:
      "Enter fixed costs, variable cost per unit, and selling price to get contribution margin, break-even quantity, and break-even revenue. Includes a compact text indicator for quick intuition.",
    category: "math",
    icon: "⚖️",
    keywords: ["break even calculator", "breakeven analysis", "fixed costs", "contribution margin", "startup costs"],
    relatedSlugs: ["markup-calculator", "roi-calculator"],
  },
  {
    slug: "inflation-calculator",
    name: "Inflation Calculator",
    description: "See future nominal amounts, purchasing power, and a year-by-year inflation table.",
    longDescription:
      "Enter an amount, annual inflation rate, and number of years to view future nominal cost for the same buying power, the purchasing power of your initial amount in today's dollars, and estimated lost buying power. Includes a year-by-year table (first 10 rows) with an ellipsis when more years exist.",
    category: "math",
    icon: "📉",
    keywords: ["inflation calculator", "purchasing power", "future value inflation", "cpi calculator", "real value"],
    relatedSlugs: ["compound-interest-calculator", "roi-calculator"],
  },

  // ── Developer Tools (CSS & Code) ──
  {
    slug: "css-gradient-generator",
    name: "CSS Gradient Generator",
    description: "Create beautiful CSS linear and radial gradients with a visual editor.",
    longDescription:
      "Design CSS gradients visually with a live preview. Choose between linear and radial gradients, set the direction, add up to 5 color stops with custom positions, and copy the generated CSS code with one click. Also shows a Tailwind CSS compatible class. Perfect for web designers and front-end developers.",
    category: "developer",
    icon: "🌈",
    keywords: ["css gradient generator", "gradient maker", "linear gradient", "radial gradient", "css background"],
    relatedSlugs: ["color-converter", "json-formatter"],
  },
  {
    slug: "image-to-base64",
    name: "Image to Base64 Converter",
    description: "Convert images to Base64 data URI strings for embedding in HTML and CSS.",
    longDescription:
      "Drag and drop or select an image file to convert it to a Base64-encoded data URI. Supports PNG, JPEG, GIF, WebP, and SVG. View a preview of the image, copy the full data URI or raw Base64 string, and see file metadata. Useful for embedding small images directly in HTML, CSS, or JSON without separate file requests.",
    category: "developer",
    icon: "🖼️",
    keywords: ["image to base64", "base64 image", "data uri", "image encoder", "embed image"],
    relatedSlugs: ["base64-encode-decode", "css-gradient-generator"],
  },
  {
    slug: "diff-checker",
    name: "Diff Checker",
    description: "Compare two texts side by side and highlight the differences line by line.",
    longDescription:
      "Paste two versions of text and instantly see what changed. Uses a Longest Common Subsequence algorithm to identify added, removed, and modified lines. Color-coded output makes it easy to spot changes at a glance. Shows statistics for lines added, removed, and unchanged. Great for comparing code, documents, and configuration files.",
    category: "developer",
    icon: "🔀",
    keywords: ["diff checker", "text compare", "code diff", "compare files", "text difference"],
    relatedSlugs: ["find-and-replace", "json-formatter"],
  },
  {
    slug: "html-entity-encoder-decoder",
    name: "HTML Entity Encoder / Decoder",
    description: "Encode special characters to HTML entities or decode entities back to text.",
    longDescription:
      "Encode text to HTML entities to safely embed it in HTML documents, or decode HTML entities back to readable text. Handles named entities (&amp;, &lt;, &gt;, &quot;) and numeric entities for non-ASCII characters. Includes a reference table of the most commonly used HTML entities.",
    category: "developer",
    icon: "🏷️",
    keywords: ["html entity encoder", "html entity decoder", "html entities", "html special characters", "html escape"],
    relatedSlugs: ["url-encode-decode", "base64-encode-decode"],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    description: "Decode and inspect JSON Web Tokens - view header, payload, and expiration status.",
    longDescription:
      "Paste a JWT token to instantly decode its header and payload with syntax-highlighted JSON output. Automatically detects expiration status by reading the exp claim and shows human-readable dates for iat, exp, and nbf fields. All processing happens client-side - your tokens never leave the browser.",
    category: "developer",
    icon: "🔓",
    keywords: ["jwt decoder", "jwt parser", "json web token", "jwt debugger", "token decoder"],
    relatedSlugs: ["base64-encode-decode", "json-formatter"],
  },

  // ── Additional Converters ──
  {
    slug: "roman-numeral-converter",
    name: "Roman Numeral Converter",
    description: "Convert between Roman numerals and decimal numbers (1-3999).",
    longDescription:
      "Switch between decimal and Roman with dedicated modes. Convert any whole number from 1 to 3999 with a step-by-step greedy breakdown, or parse standard Roman numerals with validation. Includes a reference for symbols and subtractive pairs, plus sample chips and one-click swap between directions.",
    category: "converter",
    icon: "🏛️",
    keywords: ["roman numeral converter", "roman numerals", "roman to decimal", "decimal to roman"],
    relatedSlugs: ["base-converter", "number-to-words"],
    layout: "custom",
    faqs: [
      {
        q: "What range of numbers can I convert?",
        a: "Standard classical Roman numerals cover 1 to 3999. Zero and numbers at 4000 or above need overlines or other extensions that this tool does not use.",
      },
      {
        q: "What is subtractive notation?",
        a: "When a smaller symbol comes before a larger one, you subtract. IV is 4 (5 − 1), IX is 9, XL is 40, XC is 90, CD is 400 and CM is 900. Only these pairs are allowed in standard form.",
      },
      {
        q: "Why is IIII invalid but IV valid?",
        a: "Classical rules prefer subtractive pairs over four repeats of the same symbol (IIII, XXXX, etc.). This converter accepts the standard forms used in most textbooks and clocks that follow the same rule.",
      },
      {
        q: "Does letter case matter?",
        a: "No. Input is normalised to uppercase. You can type xiv or XIV.",
      },
      {
        q: "What does the swap button do?",
        a: "It switches conversion direction and, when the current result is valid, carries that result into the other mode so you can round-trip check a value.",
      },
      {
        q: "Is conversion done on a server?",
        a: "No. Everything runs in your browser; the numbers never leave your device.",
      },
    ],
  },
  {
    slug: "base-converter",
    name: "Number Base Converter",
    description: "Convert numbers between binary, octal, decimal, and hexadecimal instantly.",
    longDescription:
      "Type a number in any base - binary (base 2), octal (base 8), decimal (base 10), or hexadecimal (base 16) - and see it converted to all other bases in real time. Handles arbitrarily large numbers using BigInt. Includes a searchable ASCII table showing decimal, hex, binary, and character values for codes 0-127.",
    category: "converter",
    icon: "🔢",
    keywords: ["binary converter", "hex converter", "decimal to binary", "number base converter", "octal converter"],
    relatedSlugs: ["roman-numeral-converter", "data-storage-converter"],
  },

  // ── Additional Generators ──
  {
    slug: "timer-stopwatch",
    name: "Timer & Stopwatch",
    description: "Countdown timer with alarm and a precision stopwatch with lap tracking.",
    longDescription:
      "Two tools in one: a countdown timer where you set hours, minutes, and seconds with a visual progress bar and audio alert, plus a precision stopwatch with lap recording. Both feature large, readable displays and simple Start/Pause/Reset controls. Runs entirely in the browser with no installation needed.",
    category: "generator",
    icon: "⏱️",
    keywords: ["online timer", "stopwatch", "countdown timer", "lap timer", "online clock"],
    relatedSlugs: ["date-calculator", "random-number-generator"],
  },

  // ── Math Tools (Tier 1) ──
  {
    slug: "scientific-calculator",
    name: "Scientific Calculator",
    description: "Full-featured calculator with trigonometry, logarithms, powers, and memory.",
    longDescription:
      "A comprehensive scientific calculator with basic arithmetic, trigonometric functions (sin, cos, tan), logarithms (log, ln), square root, powers, factorial, and constants (pi, e). Features a button grid layout with a clear expression display and result readout. All calculations run in your browser.",
    category: "math",
    icon: "🧮",
    keywords: ["scientific calculator", "math calculator", "trig calculator", "sin cos tan", "logarithm"],
    relatedSlugs: ["percentage-calculator", "quadratic-equation-solver"],
  },
  {
    slug: "gpa-calculator",
    name: "GPA Calculator",
    description: "Calculate weighted GPA on a 4.0 scale from letter grades and credit hours.",
    longDescription:
      "Add your courses with letter grades (A+ through F) and credit hours to calculate your cumulative weighted GPA on a 4.0 scale. See quality points per course and totals. Add or remove courses dynamically. Perfect for students tracking academic performance.",
    category: "math",
    icon: "🎓",
    keywords: ["gpa calculator", "grade point average", "college gpa", "weighted gpa", "grade calculator"],
    relatedSlugs: ["average-calculator", "percentage-calculator"],
  },
  {
    slug: "standard-deviation-calculator",
    name: "Standard Deviation Calculator",
    description: "Calculate mean, median, mode, variance, and standard deviation from a data set.",
    longDescription:
      "Enter numbers separated by commas or newlines to instantly calculate count, sum, mean, median, mode, range, population and sample variance, and population and sample standard deviation. Essential for statistics students and data analysts.",
    category: "math",
    icon: "📊",
    keywords: ["standard deviation", "statistics calculator", "variance", "mean median mode", "data analysis"],
    relatedSlugs: ["average-calculator", "percentage-calculator"],
  },
  {
    slug: "fraction-calculator",
    name: "Fraction Calculator",
    description: "Add, subtract, multiply, and divide fractions with automatic simplification.",
    longDescription:
      "Enter two fractions and choose an operation: add, subtract, multiply, or divide. Results are automatically simplified using the greatest common divisor. See both the simplified fraction and its decimal equivalent. Handles division by zero gracefully.",
    category: "math",
    icon: "➗",
    keywords: ["fraction calculator", "simplify fractions", "add fractions", "fraction math", "gcd"],
    relatedSlugs: ["percentage-calculator", "quadratic-equation-solver"],
  },
  {
    slug: "quadratic-equation-solver",
    name: "Quadratic Equation Solver",
    description: "Solve ax² + bx + c = 0 with real or complex roots, vertex, and axis of symmetry.",
    longDescription:
      "Enter coefficients a, b, and c to solve any quadratic equation. Displays the discriminant, both roots (real or complex), vertex coordinates (h, k), and axis of symmetry. Handles all cases: two distinct real roots, one repeated root, and complex conjugate roots.",
    category: "math",
    icon: "📐",
    keywords: ["quadratic equation", "quadratic formula", "solve equation", "roots", "vertex"],
    relatedSlugs: ["scientific-calculator", "fraction-calculator"],
  },
  {
    slug: "average-calculator",
    name: "Average Calculator",
    description: "Calculate arithmetic, weighted, geometric, and harmonic means from a set of numbers.",
    longDescription:
      "Enter numbers to calculate multiple types of averages: arithmetic mean, weighted mean (with custom weights), geometric mean, and harmonic mean. Also shows median, mode, and range. Clean tabular display makes it easy to compare different average types.",
    category: "math",
    icon: "📈",
    keywords: ["average calculator", "mean calculator", "weighted average", "geometric mean", "harmonic mean"],
    relatedSlugs: ["standard-deviation-calculator", "gpa-calculator"],
  },
];

export function getAllTools(): Tool[] {
  return tools;
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category);
}

export function getRelatedTools(tool: Tool): Tool[] {
  return tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is Tool => t !== undefined);
}
