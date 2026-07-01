"use client";

import { useState, useMemo } from "react";

const timezones = [
  { tz: "UTC", label: "UTC" },
  { tz: "America/New_York", label: "New York (EST/EDT)" },
  { tz: "America/Chicago", label: "Chicago (CST/CDT)" },
  { tz: "America/Denver", label: "Denver (MST/MDT)" },
  { tz: "America/Los_Angeles", label: "Los Angeles (PST/PDT)" },
  { tz: "Europe/London", label: "London (GMT/BST)" },
  { tz: "Europe/Paris", label: "Paris (CET/CEST)" },
  { tz: "Europe/Warsaw", label: "Warsaw (CET/CEST)" },
  { tz: "Europe/Berlin", label: "Berlin (CET/CEST)" },
  { tz: "Asia/Tokyo", label: "Tokyo (JST)" },
  { tz: "Asia/Shanghai", label: "Shanghai (CST)" },
  { tz: "Asia/Dubai", label: "Dubai (GST)" },
  { tz: "Asia/Kolkata", label: "Kolkata (IST)" },
  { tz: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
  { tz: "Pacific/Auckland", label: "Auckland (NZST/NZDT)" },
];

function formatInTz(date: Date, tz: string): string {
  return date.toLocaleString("en-US", {
    timeZone: tz,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

/** Interpret a datetime-local value as wall-clock time in `timeZone`, not browser local time. */
function parseDateTimeLocalInTimeZone(dateStr: string, timeZone: string): Date {
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  if (!match) return new Date(NaN);

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);

  let utcMs = Date.UTC(year, month - 1, day, hour, minute);

  for (let attempt = 0; attempt < 6; attempt++) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).formatToParts(new Date(utcMs));

    const got: Partial<Record<Intl.DateTimeFormatPartTypes, number>> = {};
    for (const part of parts) {
      if (part.type !== "literal") {
        got[part.type] = Number(part.value);
      }
    }

    const gotUtc = Date.UTC(
      got.year!,
      got.month! - 1,
      got.day!,
      got.hour!,
      got.minute!,
    );
    const wantUtc = Date.UTC(year, month - 1, day, hour, minute);
    const diff = wantUtc - gotUtc;
    if (diff === 0) break;
    utcMs += diff;
  }

  return new Date(utcMs);
}

export default function TimezoneConverter() {
  const [dateStr, setDateStr] = useState(() => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const local = new Date(now.getTime() - offset * 60000);
    return local.toISOString().slice(0, 16);
  });
  const [fromTz, setFromTz] = useState("UTC");

  const date = useMemo(
    () => parseDateTimeLocalInTimeZone(dateStr, fromTz),
    [dateStr, fromTz],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1">
          <label htmlFor="timezone-datetime" className="mb-1 block text-sm font-medium text-gray-700">Date & Time</label>
          <input
            id="timezone-datetime"
            type="datetime-local"
            value={dateStr}
            onChange={(e) => setDateStr(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="timezone-source" className="mb-1 block text-sm font-medium text-gray-700">Source Timezone</label>
          <select
            id="timezone-source"
            value={fromTz}
            onChange={(e) => setFromTz(e.target.value)}
            className="rounded-lg border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            {timezones.map((t) => <option key={t.tz} value={t.tz}>{t.label}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {timezones.map((t) => (
          <div
            key={t.tz}
            className={`rounded-lg p-3 ${t.tz === fromTz ? "bg-indigo-50 ring-2 ring-indigo-200" : "bg-gray-50"}`}
          >
            <div className="text-xs font-semibold text-gray-500">{t.label}</div>
            <div className="mt-1 font-mono text-sm text-gray-900">{formatInTz(date, t.tz)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
