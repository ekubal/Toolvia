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
  "character-counter": dynamic(() => import("./implementations/CharacterCounter")),
  "number-to-words": dynamic(() => import("./implementations/NumberToWords")),
  "text-sorter": dynamic(() => import("./implementations/TextSorter")),
  "whitespace-remover": dynamic(() => import("./implementations/WhitespaceRemover")),
  "text-repeater": dynamic(() => import("./implementations/TextRepeater")),
  "upside-down-text": dynamic(() => import("./implementations/UpsideDownText")),
  "strikethrough-text": dynamic(() => import("./implementations/StrikethroughText")),
  "small-text-generator": dynamic(() => import("./implementations/SmallTextGenerator")),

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
  "aspect-ratio-calculator": dynamic(() => import("./implementations/AspectRatioCalculator")),
  "shoe-size-converter": dynamic(() => import("./implementations/ShoeSizeConverter")),
  "cooking-converter": dynamic(() => import("./implementations/CookingConverter")),
  "fuel-cost-calculator": dynamic(() => import("./implementations/FuelCostCalculator")),
  "electricity-cost-calculator": dynamic(() => import("./implementations/ElectricityCostCalculator")),
  "area-converter": dynamic(() => import("./implementations/AreaConverter")),
  "volume-converter": dynamic(() => import("./implementations/VolumeConverter")),
  "pressure-converter": dynamic(() => import("./implementations/PressureConverter")),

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
  "salary-calculator": dynamic(() => import("./implementations/SalaryCalculator")),
  "roi-calculator": dynamic(() => import("./implementations/RoiCalculator")),
  "discount-calculator": dynamic(() => import("./implementations/DiscountCalculator")),
  "markup-calculator": dynamic(() => import("./implementations/MarkupCalculator")),
  "sales-tax-calculator": dynamic(() => import("./implementations/SalesTaxCalculator")),
  "savings-goal-calculator": dynamic(() => import("./implementations/SavingsGoalCalculator")),
  "break-even-calculator": dynamic(() => import("./implementations/BreakEvenCalculator")),
  "inflation-calculator": dynamic(() => import("./implementations/InflationCalculator")),
  "scientific-calculator": dynamic(() => import("./implementations/ScientificCalculator")),
  "gpa-calculator": dynamic(() => import("./implementations/GpaCalculator")),
  "standard-deviation-calculator": dynamic(() => import("./implementations/StandardDeviationCalculator")),
  "fraction-calculator": dynamic(() => import("./implementations/FractionCalculator")),
  "quadratic-equation-solver": dynamic(() => import("./implementations/QuadraticEquationSolver")),
  "average-calculator": dynamic(() => import("./implementations/AverageCalculator")),
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Component = components[slug];
  if (!Component) {
    return <p className="text-muted-foreground">Tool not found.</p>;
  }
  return <Component />;
}
