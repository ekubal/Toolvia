# ToolNest - Status projektu

## Koncept

Portal z darmowymi narzędziami online, monetyzowany reklamami. Rynek anglojęzyczny (globalny). Przewaga konkurencyjna: szybkość produkcji narzędzi dzięki AI.

## Stack technologiczny

- **Next.js 16** (App Router, SSG dla SEO)
- **Tailwind CSS v4**
- **TypeScript**
- Hosting docelowy: Vercel (free tier)

## Co zbudowano

### Infrastruktura

- Scaffold projektu z pełnym CI-ready setupem
- Layout (header, footer, nawigacja)
- System szablonów - dodanie nowego narzędzia = 3 pliki
- Dynamiczny routing `/tools/[slug]` z `generateStaticParams`
- SEO: sitemap.xml, robots.txt, meta tagi, OpenGraph, keywords

### 25 narzędzi w 5 kategoriach

| Kategoria | Narzędzia |
|---|---|
| **Text** (6) | Word Counter, Case Converter, Text Reverser, Slug Generator, Remove Duplicates, Find & Replace |
| **Developer** (6) | JSON Formatter, Base64, URL Encode, Hash Generator, Regex Tester, Markdown Preview |
| **Converters** (7) | Temperature, Length, Weight, Data Storage, Speed, Timezone, Color |
| **Generators** (4) | Lorem Ipsum, Password, UUID, Random Number |
| **Math** (2) | Percentage Calculator, BMI Calculator |

### Build

- 31 stron SSG, zero błędów, kompilacja ~2.5s

## Co zostało do zrobienia

| Priorytet | Zadanie |
|---|---|
| **1** | Deploy na Vercel + domena |
| **2** | Google Search Console + submit sitemap |
| **3** | Analytics (GA4 / Plausible) |
| **4** | Kolejne narzędzia (cel: 100) |
| **5** | Artykuły poradnikowe (MDX) obudowujące narzędzia |
| **6** | Monetyzacja (AdSense na start → Ezoic/Mediavine po progach ruchu) |

## Analiza rynkowa

### Rozważane nisze

| Kryterium | Tech How-To | Finanse | Przepisy | Narzędzia online | Dom/DIY |
|---|---|---|---|---|---|
| CPM/CPC | ★★★★ | ★★★★★ | ★★ | ★★★ | ★★★ |
| Wolumen | ★★★★ | ★★★★ | ★★★★★ | ★★★★ | ★★★ |
| Niska konkurencja | ★★★ | ★ | ★★ | ★★★★★ | ★★★ |
| Przewaga IT | ★★★★★ | ★★ | ★ | ★★★★★ | ★★ |
| Skalowalność | ★★★★ | ★★★ | ★★★ | ★★★★★ | ★★★ |
| **SUMA** | **20** | **15** | **13** | **22** | **14** |

### Uzasadnienie wyboru: Narzędzia online + poradniki

1. **Maksymalne wykorzystanie kompetencji IT** - jako developer budujesz interaktywne narzędzia, których statyczni twórcy treści nie dostarczą. To realny moat.
2. **Efekt kuli śnieżnej** - każde narzędzie to osobna landing page zbierająca ruch z long-tail keywords latami bez aktualizacji.
3. **Niska konkurencja w niszach** - zapytania typu "kalkulator OC", "generator regulaminu", "konwerter JSON do CSV" mają tysiące wyszukiwań i słabą konkurencję.
4. **Naturalny cross-sell z treściami** - narzędzie + artykuł poradnikowy = podwójna wartość SEO.
5. **Wysoki engagement** - interaktywne narzędzia podnoszą session duration i viewability reklam.

## Strategia AI

### Gdzie AI daje przewagę na każdym etapie

| Etap | Zastosowanie AI | Efekt |
|---|---|---|
| **Research** | Analiza keyword gaps, kategoryzacja i priorytetyzacja zapytań | Tygodnie → godziny |
| **Generowanie narzędzi** | AI generuje logikę komponentu, dev robi review + deploy | 2-3 narzędzia dziennie |
| **Treści** | LLM generuje drafty artykułów 800-1500 słów, finalna redakcja manualna | 10-20 artykułów dziennie |
| **SEO on-page** | Auto-generowanie meta tagów, schema.org, internal links, alt-textów | Pełna automatyzacja boilerplate |
| **Wielojęzyczność** | Ten sam content w PL/EN/DE niemal za darmo | Mnożnik ruchu x3 |
| **Monitoring** | AI analizuje analytics → wskazuje strony z potencjałem | Szybsza iteracja |

### Kluczowa zasada

AI jako accelerator, nie jedyny autor. Google nagradza "helpful content" - finalna redakcja i unikalna wartość (screenshoty, dane, doświadczenie) jest kluczowa.

## Harmonogram produkcji

| Okres | Cel | Milestone |
|---|---|---|
| Tydzień 1-2 | Szkielet + system szablonów + CI/CD | ✅ Ukończone |
| Tydzień 3-4 | Pierwsze 30 narzędzi + 30 artykułów | 25/30 narzędzi gotowych |
| Miesiąc 2 | Kolejne 50 narzędzi + 50 artykułów | Deploy, Search Console |
| Miesiąc 3 | 100+ narzędzi, optymalizacja SEO, monetyzacja | 10-30k UV/msc |
| Miesiąc 4-6 | Skalowanie, wersje językowe, link building | Cel: 50k sessions/msc |

## Strategia monetyzacji

| Próg ruchu | Sieć reklamowa | Szacowany RPM |
|---|---|---|
| 0 - 10k sessions/msc | Google AdSense | $1-3 RPM |
| 10k+ sessions/msc | Ezoic | $5-12 RPM |
| 50k+ sessions/msc | Mediavine | $15-25 RPM |
| 100k+ sessions/msc | AdThrive / Mediavine Premium | $20-35 RPM |

RPM = Revenue Per Mille (przychód na 1000 odsłon). Przy 100k sessions/msc i RPM $20 = ~$2000/msc.

## Instrukcja dodawania nowego narzędzia

Dodanie nowego narzędzia wymaga zmian w 3 plikach:

### 1. Komponent narzędzia

Utwórz `src/components/tools/implementations/NazwaNarzedzia.tsx`:

```tsx
"use client";
import { useState } from "react";

export default function NazwaNarzedzia() {
  // logika narzędzia
  return <div>...</div>;
}
```

### 2. Wpis w rejestrze

Dodaj obiekt do tablicy `tools` w `src/data/tools/registry.ts`:

```typescript
{
  slug: "nazwa-narzedzia",
  name: "Nazwa Narzędzia",
  description: "Krótki opis (do kart i meta description).",
  longDescription: "Dłuższy opis SEO (do strony narzędzia).",
  category: "text", // text | developer | converter | generator | math
  icon: "🔧",
  keywords: ["keyword1", "keyword2"],
  relatedSlugs: ["inne-narzedzie"],
}
```

### 3. Import w ToolRenderer

Dodaj dynamic import w `src/components/tools/ToolRenderer.tsx`:

```typescript
"nazwa-narzedzia": dynamic(() => import("./implementations/NazwaNarzedzia")),
```

Po tych 3 krokach narzędzie automatycznie:
- Pojawia się na stronie głównej i liście narzędzi
- Ma własną stronę `/tools/nazwa-narzedzia` (SSG)
- Jest w sitemap.xml
- Ma meta tagi, OpenGraph, breadcrumby, related tools

## Pomysły na kolejne narzędzia

### Priorytet wysoki (duży wolumen wyszukiwań)

- Kalkulator procentu składanego (compound interest calculator)
- Kalkulator rat kredytu (loan/mortgage calculator)
- Konwerter walut (currency converter - wymaga API)
- Kalkulator wieku (age calculator)
- Kalkulator dat (date calculator - days between dates)
- Kalkulator kalorii (calorie calculator)
- Timer / Stoper online (online timer / stopwatch)
- QR Code Generator
- Image to Base64 converter
- CSS Gradient Generator

### Priorytet średni

- IP Address Lookup
- Pomodoro Timer
- Invoice Generator
- Konwerter Roman Numerals
- Kalkulator GPA
- Kalkulator podatkowy (tax calculator)
- Konwerter Number to Words
- Text to ASCII Art
- Diff Checker (porównywanie tekstów)
- HTML Entity Encoder/Decoder

### Priorytet niski (niszowe, ale niska konkurencja)

- Cron Expression Generator
- JWT Decoder
- chmod Calculator
- SQL Formatter
- YAML to JSON Converter
- Subnet Calculator
- Aspect Ratio Calculator
- Tip Calculator
- Fuel Cost Calculator
- Binary/Decimal/Hex Converter
