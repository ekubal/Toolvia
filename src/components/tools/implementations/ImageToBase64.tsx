"use client";

import { useCallback, useRef, useState } from "react";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT_TYPES = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/svg+xml",
] as const;
const ACCEPT_ATTR = ACCEPT_TYPES.join(",");

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function stripDataUrl(dataUrl: string) {
  const i = dataUrl.indexOf(",");
  return i >= 0 ? dataUrl.slice(i + 1) : dataUrl;
}

export default function ImageToBase64() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");
  const [copiedData, setCopiedData] = useState(false);
  const [copiedRaw, setCopiedRaw] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const rawBase64 = dataUrl ? stripDataUrl(dataUrl) : "";

  const resetOutputs = useCallback(() => {
    setDataUrl("");
    setError("");
  }, []);

  const processFile = useCallback(
    (next: File) => {
      setError("");
      if (!ACCEPT_TYPES.includes(next.type as (typeof ACCEPT_TYPES)[number])) {
        setFile(null);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return null;
        });
        resetOutputs();
        setError("Unsupported file type. Use PNG, JPEG, GIF, WebP, or SVG.");
        return;
      }
      if (next.size > MAX_BYTES) {
        setFile(null);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return null;
        });
        resetOutputs();
        setError(`File exceeds 5 MB limit (${formatBytes(next.size)}).`);
        return;
      }
      setFile(next);
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === "string") {
          setDataUrl(result);
        }
      };
      reader.onerror = () => {
        setError("Could not read the file.");
        setDataUrl("");
      };
      reader.readAsDataURL(next);
      const objectUrl = URL.createObjectURL(next);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return objectUrl;
      });
    },
    [resetOutputs],
  );

  const handleFiles = useCallback(
    (list: FileList | null) => {
      const next = list?.[0];
      if (!next) return;
      processFile(next);
    },
    [processFile],
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const onDragLeave = () => setDragActive(false);

  const clear = () => {
    setFile(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    resetOutputs();
  };

  const copyData = async () => {
    if (!dataUrl) return;
    await navigator.clipboard.writeText(dataUrl);
    setCopiedData(true);
    setTimeout(() => setCopiedData(false), 1500);
  };

  const copyRaw = async () => {
    if (!rawBase64) return;
    await navigator.clipboard.writeText(rawBase64);
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`rounded-lg border border-border p-4 transition-colors ${
          dragActive ? "bg-accent-light" : "bg-muted"
        }`}
      >
        <p className="mb-3 text-sm text-muted-foreground">
          Drag and drop an image here, or choose a file (PNG, JPEG, GIF, WebP, SVG, max 5 MB).
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
          >
            Select image
          </button>
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT_ATTR}
            className="sr-only"
            onChange={onInputChange}
          />
          {file && (
            <button
              type="button"
              onClick={clear}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-border bg-card p-3 text-sm text-foreground" role="alert">
          {error}
        </div>
      )}

      {file && previewUrl && (
        <div className="rounded-lg border border-border p-4 space-y-3">
          <div className="flex justify-center rounded-lg border border-border bg-card p-3">
            <img
              src={previewUrl}
              alt=""
              className="max-h-48 w-full object-contain"
            />
          </div>
          <dl className="grid gap-1 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">File name</dt>
              <dd className="font-medium text-foreground">{file.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Size</dt>
              <dd className="font-medium text-foreground">{formatBytes(file.size)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted-foreground">MIME type</dt>
              <dd className="font-mono text-sm text-foreground">{file.type || "—"}</dd>
            </div>
          </dl>
        </div>
      )}

      {dataUrl && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Base64 payload length:{" "}
            <span className="font-mono font-medium text-foreground">{rawBase64.length}</span>{" "}
            characters
          </p>

          <div className="rounded-lg border border-border p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-medium text-foreground">Data URI</label>
              <button
                type="button"
                onClick={copyData}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
              >
                {copiedData ? "Copied" : "Copy"}
              </button>
            </div>
            <textarea
              readOnly
              value={dataUrl}
              rows={6}
              className="w-full resize-y rounded-lg border border-border bg-background p-3 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>

          <div className="rounded-lg border border-border p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-medium text-foreground">Raw Base64</label>
              <button
                type="button"
                onClick={copyRaw}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
              >
                {copiedRaw ? "Copied" : "Copy"}
              </button>
            </div>
            <textarea
              readOnly
              value={rawBase64}
              rows={6}
              className="w-full resize-y rounded-lg border border-border bg-background p-3 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>
        </div>
      )}
    </div>
  );
}
