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
    description: "Count words, characters, sentences, and paragraphs in your text instantly.",
    longDescription: "Paste or type your text to get an instant breakdown of word count, character count (with and without spaces), sentence count, paragraph count, and estimated reading time. Perfect for writers, students, and SEO professionals who need to meet specific length requirements.",
    category: "text",
    icon: "📊",
    keywords: ["word counter", "character counter", "text analysis", "word count", "reading time"],
    relatedSlugs: ["case-converter", "lorem-ipsum-generator"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    description: "Convert text between UPPER, lower, Title, camelCase, snake_case, and more.",
    longDescription: "Instantly convert your text to any case format: uppercase, lowercase, title case, sentence case, camelCase, snake_case, kebab-case, or CONSTANT_CASE. Each conversion shows a live preview with one-click copy. Essential for developers and writers who need consistent text formatting.",
    category: "text",
    icon: "🔠",
    keywords: ["case converter", "uppercase", "lowercase", "title case", "camelcase", "snake case"],
    relatedSlugs: ["word-counter", "slug-generator"],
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
    description: "Convert colors between HEX, RGB, and HSL formats instantly.",
    longDescription:
      "Enter a color in any format - HEX, RGB, or HSL - and see it converted to all other formats in real time. Includes a live color preview swatch. Essential for designers, front-end developers, and anyone working with CSS colors who needs to switch between color notations quickly.",
    category: "converter",
    icon: "🎨",
    keywords: ["color converter", "hex to rgb", "rgb to hsl", "color picker", "css colors"],
    relatedSlugs: ["temperature-converter", "length-converter"],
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
    description: "Convert between bytes, KB, MB, GB, TB, and PB instantly.",
    longDescription: "Convert digital storage values between bytes, kilobytes, megabytes, gigabytes, terabytes, and petabytes. Uses binary (1024-based) units as standard in computing. Essential for developers, system administrators, and anyone working with file sizes and storage capacity.",
    category: "converter",
    icon: "💾",
    keywords: ["data storage converter", "bytes to gb", "mb to gb", "file size converter"],
    relatedSlugs: ["speed-converter", "length-converter"],
  },
  {
    slug: "speed-converter",
    name: "Speed Converter",
    description: "Convert between m/s, km/h, mph, knots, ft/s, and Mach.",
    longDescription: "Convert speed values between meters per second, kilometers per hour, miles per hour, knots, feet per second, and Mach number. All conversions update in real time. Useful for aviation, navigation, physics, and everyday speed comparisons.",
    category: "converter",
    icon: "🏎️",
    keywords: ["speed converter", "mph to kmh", "knots to mph", "velocity converter"],
    relatedSlugs: ["length-converter", "temperature-converter"],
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
    description: "Calculate percentages: X% of Y, X is what % of Y, and percentage change.",
    longDescription: "Three percentage calculators in one: find what X% of Y is, find what percentage X is of Y, and calculate the percentage change between two values. Results update in real time as you type. Covers the most common percentage calculations for school, business, and everyday use.",
    category: "math",
    icon: "%",
    keywords: ["percentage calculator", "percent calculator", "percentage change", "percent of"],
    relatedSlugs: ["bmi-calculator", "compound-interest-calculator"],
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
      "Convert any number from 1 to 3999 to its Roman numeral representation, or convert Roman numerals back to decimal. Input validation ensures correct Roman numeral syntax. Includes a handy reference table of all Roman numeral symbol values.",
    category: "converter",
    icon: "🏛️",
    keywords: ["roman numeral converter", "roman numerals", "roman to decimal", "decimal to roman"],
    relatedSlugs: ["base-converter", "length-converter"],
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
