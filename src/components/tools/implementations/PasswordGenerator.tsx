"use client";

import { useState, useCallback } from "react";

const charsets = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

function calcStrength(password: string): { label: string; color: string; width: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) return { label: "Weak", color: "bg-red-500", width: "w-1/4" };
  if (score <= 3) return { label: "Fair", color: "bg-yellow-500", width: "w-1/2" };
  if (score <= 4) return { label: "Good", color: "bg-blue-500", width: "w-3/4" };
  return { label: "Strong", color: "bg-green-500", width: "w-full" };
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    let pool = "";
    for (const [key, enabled] of Object.entries(options)) {
      if (enabled) pool += charsets[key as keyof typeof charsets];
    }
    if (!pool) pool = charsets.lowercase;
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    const pw = Array.from(array, (n) => pool[n % pool.length]).join("");
    setPassword(pw);
  }, [length, options]);

  const strength = password ? calcStrength(password) : null;

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-4">
        <div className="flex-1">
          <label htmlFor="password-length" className="mb-1 block text-sm font-medium text-gray-700">
            Length: {length}
          </label>
          <input
            id="password-length"
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm">
        {(Object.keys(options) as (keyof typeof options)[]).map((key) => (
          <label key={key} className="flex items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              checked={options[key]}
              onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
              className="rounded border-gray-300 text-indigo-600"
            />
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </label>
        ))}
      </div>

      <button
        onClick={generate}
        className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Generate Password
      </button>

      {password && (
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-sm font-medium text-gray-700">Your Password</span>
            <button
              onClick={() => { navigator.clipboard.writeText(password); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              className="text-xs text-indigo-600 hover:text-indigo-800"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="rounded-lg bg-gray-900 p-4 font-mono text-lg text-green-400 break-all">
            {password}
          </div>
          {strength && (
            <div className="mt-2 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                <div className={`h-full rounded-full ${strength.color} ${strength.width} transition-all`} />
              </div>
              <span className="text-sm font-medium text-gray-600">{strength.label}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
