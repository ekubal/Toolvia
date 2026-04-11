"use client";

import { useMemo, useState, type ReactNode } from "react";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-3 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";

const stringStyle = { color: "hsl(142 65% 40%)" };
const numberStyle = { color: "hsl(25 90% 42%)" };
const boolStyle = { color: "hsl(199 80% 45%)" };

function decodeBase64UrlSegment(segment: string): string {
  const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
  const pad = (4 - (base64.length % 4)) % 4;
  const padded = base64 + "=".repeat(pad);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
}

function formatClaimTime(seconds: number): string {
  try {
    return new Date(seconds * 1000).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  } catch {
    return "";
  }
}

function renderPrimitive(
  value: unknown,
  propKey: string | undefined,
  annotateTimeClaims: boolean,
): ReactNode {
  if (value === null) {
    return <span className="text-muted-foreground">null</span>;
  }
  if (typeof value === "boolean") {
    return <span style={boolStyle}>{value ? "true" : "false"}</span>;
  }
  if (typeof value === "number") {
    const showTime =
      annotateTimeClaims &&
      propKey !== undefined &&
      (propKey === "iat" || propKey === "exp" || propKey === "nbf");
    const suffix = showTime ? formatClaimTime(value) : "";
    return (
      <>
        <span style={numberStyle}>{String(value)}</span>
        {suffix ? (
          <span className="text-muted-foreground"> ({suffix})</span>
        ) : null}
      </>
    );
  }
  if (typeof value === "string") {
    return <span style={stringStyle}>{JSON.stringify(value)}</span>;
  }
  if (typeof value === "undefined") {
    return <span className="text-muted-foreground">undefined</span>;
  }
  return <span className="text-muted-foreground">{String(value)}</span>;
}

function PrettifiedJson({
  value,
  annotateTimeClaims,
}: {
  value: unknown;
  annotateTimeClaims?: boolean;
}) {
  function walk(node: unknown, depth: number, propKey: string | undefined): ReactNode {
    if (node === null || typeof node !== "object") {
      return renderPrimitive(node, propKey, annotateTimeClaims ?? false);
    }
    const pad = depth * 12;
    if (Array.isArray(node)) {
      return (
        <div className="wrap-break-word">
          <div style={{ paddingLeft: pad }}>{"["}</div>
          {node.map((item, i) => (
            <div key={i} style={{ paddingLeft: pad + 12 }}>
              {walk(item, depth + 1, undefined)}
              {i < node.length - 1 ? "," : ""}
            </div>
          ))}
          <div style={{ paddingLeft: pad }}>{"]"}</div>
        </div>
      );
    }
    const entries = Object.entries(node as Record<string, unknown>);
    return (
      <div className="wrap-break-word">
        <div style={{ paddingLeft: pad }}>{"{"}</div>
        {entries.map(([k, val], idx) => (
          <div key={k} style={{ paddingLeft: pad + 12 }}>
            <span className="text-accent">&quot;{k}&quot;</span>
            {": "}
            {walk(val, depth + 1, k)}
            {idx < entries.length - 1 ? "," : ""}
          </div>
        ))}
        <div style={{ paddingLeft: pad }}>{"}"}</div>
      </div>
    );
  }
  return <div className="font-mono text-sm text-foreground">{walk(value, 0, undefined)}</div>;
}

type Parsed =
  | { kind: "empty" }
  | { kind: "error"; message: string }
  | {
      kind: "ok";
      header: unknown;
      payload: unknown;
      signature: string;
      expStatus: "valid" | "expired" | "none";
    };

export default function JwtDecoder() {
  const [token, setToken] = useState("");

  const parsed: Parsed = useMemo(() => {
    const raw = token.trim();
    if (!raw) return { kind: "empty" };
    const parts = raw.split(".");
    if (parts.length !== 3) {
      return {
        kind: "error",
        message: "A JWT must have exactly three segments separated by dots (header, payload, signature).",
      };
    }
    try {
      const headerText = decodeBase64UrlSegment(parts[0]);
      const payloadText = decodeBase64UrlSegment(parts[1]);
      const header = JSON.parse(headerText) as unknown;
      const payload = JSON.parse(payloadText) as Record<string, unknown>;
      const signature = parts[2];
      let expStatus: "valid" | "expired" | "none" = "none";
      const expVal = payload.exp;
      if (typeof expVal === "number") {
        expStatus = expVal * 1000 > Date.now() ? "valid" : "expired";
      }
      return { kind: "ok", header, payload, signature, expStatus };
    } catch {
      return {
        kind: "error",
        message: "Invalid JWT: segments must be valid Base64-URL and header and payload must be JSON.",
      };
    }
  }, [token]);

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="jwt-input" className="mb-1 block text-sm font-medium text-foreground">
          JWT token
        </label>
        <textarea
          id="jwt-input"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
          className={inputCls}
          rows={6}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={parsed.kind === "error"}
        />
      </div>

      {parsed.kind === "error" && (
        <div
          className="rounded-lg border border-border bg-muted p-4 text-sm text-red-600"
          role="alert"
        >
          {parsed.message}
        </div>
      )}

      {parsed.kind === "ok" && (
        <>
          <div className="rounded-lg border border-border bg-muted p-4">
            <span className="text-sm font-medium text-foreground">Token expiration: </span>
            {parsed.expStatus === "valid" && (
              <span className="text-sm font-medium text-green-600">Valid</span>
            )}
            {parsed.expStatus === "expired" && (
              <span className="text-sm font-medium text-red-600">Expired</span>
            )}
            {parsed.expStatus === "none" && (
              <span className="text-sm font-medium text-muted-foreground">No expiry</span>
            )}
          </div>

          <section className="rounded-lg border border-border p-4" aria-labelledby="jwt-header-heading">
            <h2 id="jwt-header-heading" className="mb-3 text-sm font-semibold text-foreground">
              Header
            </h2>
            <div className="rounded-md bg-card p-3">
              <PrettifiedJson value={parsed.header} />
            </div>
          </section>

          <section className="rounded-lg border border-border p-4" aria-labelledby="jwt-payload-heading">
            <h2 id="jwt-payload-heading" className="mb-3 text-sm font-semibold text-foreground">
              Payload
            </h2>
            <div className="rounded-md bg-card p-3">
              <PrettifiedJson value={parsed.payload} annotateTimeClaims />
            </div>
          </section>

          <section className="rounded-lg border border-border p-4" aria-labelledby="jwt-signature-heading">
            <h2 id="jwt-signature-heading" className="mb-3 text-sm font-semibold text-foreground">
              Signature
            </h2>
            <p className="break-all font-mono text-sm text-foreground">{parsed.signature}</p>
          </section>
        </>
      )}
    </div>
  );
}
