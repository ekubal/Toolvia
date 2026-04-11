"use client";

import { useEffect, useMemo, useState } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-3 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";

const labelCls = "mb-1 block text-sm font-medium text-foreground";

const primaryBtnCls =
  "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors";

function encodeHtmlEntities(text: string): string {
  let out = "";
  for (const ch of text) {
    const cp = ch.codePointAt(0)!;
    if (ch === "&") out += "&amp;";
    else if (ch === "<") out += "&lt;";
    else if (ch === ">") out += "&gt;";
    else if (ch === '"') out += "&quot;";
    else if (ch === "'") out += "&#39;";
    else if (cp > 127) out += `&#x${cp.toString(16).toUpperCase()};`;
    else out += ch;
  }
  return out;
}

function decodeWithTextarea(html: string): string {
  const ta = document.createElement("textarea");
  ta.innerHTML = html;
  return ta.value;
}

const entityRows: { entity: string; char: string; desc: string }[] = [
  { entity: "&amp;", char: "&", desc: "Ampersand" },
  { entity: "&lt;", char: "<", desc: "Less than" },
  { entity: "&gt;", char: ">", desc: "Greater than" },
  { entity: "&quot;", char: '"', desc: "Double quote" },
  { entity: "&apos;", char: "'", desc: "Apostrophe" },
  { entity: "&nbsp;", char: "\u00A0", desc: "Non-breaking space" },
  { entity: "&copy;", char: "©", desc: "Copyright" },
  { entity: "&reg;", char: "®", desc: "Registered" },
  { entity: "&trade;", char: "™", desc: "Trademark" },
  { entity: "&euro;", char: "€", desc: "Euro" },
  { entity: "&pound;", char: "£", desc: "Pound" },
  { entity: "&mdash;", char: "—", desc: "Em dash" },
  { entity: "&ndash;", char: "–", desc: "En dash" },
  { entity: "&hellip;", char: "…", desc: "Horizontal ellipsis" },
  { entity: "&deg;", char: "°", desc: "Degree" },
];

export default function HtmlEntityEncoderDecoder() {
  const [encodeIn, setEncodeIn] = useState("");
  const [decodeIn, setDecodeIn] = useState("");
  const [mounted, setMounted] = useState(false);
  const [copiedEnc, setCopiedEnc] = useState(false);
  const [copiedDec, setCopiedDec] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const encodedOut = useMemo(() => encodeHtmlEntities(encodeIn), [encodeIn]);

  const decodedOut = useMemo(() => {
    if (!mounted) return "";
    return decodeWithTextarea(decodeIn);
  }, [mounted, decodeIn]);

  function copyEnc() {
    void navigator.clipboard.writeText(encodedOut);
    setCopiedEnc(true);
    setTimeout(() => setCopiedEnc(false), 1500);
  }

  function copyDec() {
    void navigator.clipboard.writeText(decodedOut);
    setCopiedDec(true);
    setTimeout(() => setCopiedDec(false), 1500);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Encode HTML Entities</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="html-ent-encode-in" className={labelCls}>
              Input
            </label>
            <textarea
              id="html-ent-encode-in"
              value={encodeIn}
              onChange={(e) => setEncodeIn(e.target.value)}
              rows={5}
              className={inputCls}
              spellCheck={false}
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label htmlFor="html-ent-encode-out" className={labelCls}>
                Output
              </label>
              <button type="button" onClick={copyEnc} className={primaryBtnCls}>
                {copiedEnc ? "Copied" : "Copy"}
              </button>
            </div>
            <textarea
              id="html-ent-encode-out"
              value={encodedOut}
              readOnly
              rows={5}
              className={inputCls}
              spellCheck={false}
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Decode HTML Entities</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="html-ent-decode-in" className={labelCls}>
              Input
            </label>
            <textarea
              id="html-ent-decode-in"
              value={decodeIn}
              onChange={(e) => setDecodeIn(e.target.value)}
              rows={5}
              className={inputCls}
              spellCheck={false}
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label htmlFor="html-ent-decode-out" className={labelCls}>
                Output
              </label>
              <button type="button" onClick={copyDec} className={primaryBtnCls}>
                {copiedDec ? "Copied" : "Copy"}
              </button>
            </div>
            <textarea
              id="html-ent-decode-out"
              value={decodedOut}
              readOnly
              rows={5}
              className={inputCls}
              spellCheck={false}
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Common HTML entities</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="bg-muted px-3 py-2 font-medium text-foreground">Entity</th>
                <th className="bg-muted px-3 py-2 font-medium text-foreground">Character</th>
                <th className="bg-muted px-3 py-2 font-medium text-foreground">Description</th>
              </tr>
            </thead>
            <tbody>
              {entityRows.map((row) => (
                <tr key={row.entity} className="border-b border-border last:border-0">
                  <td className="px-3 py-2 font-mono text-accent">{row.entity}</td>
                  <td className="px-3 py-2 font-mono text-foreground">{row.char}</td>
                  <td className="px-3 py-2 text-muted-foreground">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
