"use client";

import dynamic from "next/dynamic";

const components: Record<string, React.ComponentType> = {
  // Text Tools
  "word-counter": dynamic(() => import("./implementations/WordCounter")),
  "case-converter": dynamic(() => import("./implementations/CaseConverter")),
  "text-reverser": dynamic(() => import("./implementations/TextReverser")),
  "slug-generator": dynamic(() => import("./implementations/SlugGenerator")),
  "remove-duplicate-lines": dynamic(() => import("./implementations/RemoveDuplicateLines")),
  "find-and-replace": dynamic(() => import("./implementations/FindAndReplace")),

  // Developer Tools
  "json-formatter": dynamic(() => import("./implementations/JsonFormatter")),
  "base64-encode-decode": dynamic(() => import("./implementations/Base64EncodeDecode")),
  "url-encode-decode": dynamic(() => import("./implementations/UrlEncodeDecode")),
  "hash-generator": dynamic(() => import("./implementations/HashGenerator")),
  "regex-tester": dynamic(() => import("./implementations/RegexTester")),
  "markdown-preview": dynamic(() => import("./implementations/MarkdownPreview")),
  "css-gradient-generator": dynamic(() => import("./implementations/CssGradientGenerator")),
  "image-to-base64": dynamic(() => import("./implementations/ImageToBase64")),
  "diff-checker": dynamic(() => import("./implementations/DiffChecker")),
  "html-entity-encoder-decoder": dynamic(() => import("./implementations/HtmlEntityEncoderDecoder")),
  "jwt-decoder": dynamic(() => import("./implementations/JwtDecoder")),

  // Converters
  "color-converter": dynamic(() => import("./implementations/ColorConverter")),
  "roman-numeral-converter": dynamic(() => import("./implementations/RomanNumeralConverter")),
  "base-converter": dynamic(() => import("./implementations/BaseConverter")),
  "temperature-converter": dynamic(() => import("./implementations/TemperatureConverter")),
  "length-converter": dynamic(() => import("./implementations/LengthConverter")),
  "weight-converter": dynamic(() => import("./implementations/WeightConverter")),
  "data-storage-converter": dynamic(() => import("./implementations/DataStorageConverter")),
  "speed-converter": dynamic(() => import("./implementations/SpeedConverter")),
  "timezone-converter": dynamic(() => import("./implementations/TimezoneConverter")),

  // Generators
  "timer-stopwatch": dynamic(() => import("./implementations/TimerStopwatch")),
  "lorem-ipsum-generator": dynamic(() => import("./implementations/LoremIpsumGenerator")),
  "password-generator": dynamic(() => import("./implementations/PasswordGenerator")),
  "uuid-generator": dynamic(() => import("./implementations/UuidGenerator")),
  "random-number-generator": dynamic(() => import("./implementations/RandomNumberGenerator")),

  // Math Tools
  "percentage-calculator": dynamic(() => import("./implementations/PercentageCalculator")),
  "bmi-calculator": dynamic(() => import("./implementations/BmiCalculator")),
  "compound-interest-calculator": dynamic(() => import("./implementations/CompoundInterestCalculator")),
  "age-calculator": dynamic(() => import("./implementations/AgeCalculator")),
  "date-calculator": dynamic(() => import("./implementations/DateCalculator")),
  "loan-calculator": dynamic(() => import("./implementations/LoanCalculator")),
  "calorie-calculator": dynamic(() => import("./implementations/CalorieCalculator")),
  "tip-calculator": dynamic(() => import("./implementations/TipCalculator")),
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Component = components[slug];
  if (!Component) {
    return <p className="text-muted-foreground">Tool not found.</p>;
  }
  return <Component />;
}
