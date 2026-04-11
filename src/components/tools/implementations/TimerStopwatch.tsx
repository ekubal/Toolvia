"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Tab = "timer" | "stopwatch";

const inputCls =
  "w-full rounded-lg border border-border bg-background p-2 text-sm font-mono text-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none";

const labelCls = "mb-1 block text-sm font-medium text-foreground";

const btnPrimary =
  "rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors";

const btnSecondary =
  "rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function parseDurationMs(h: number, m: number, s: number) {
  return (h * 3600 + m * 60 + s) * 1000;
}

function formatHMS(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatStopwatch(ms: number) {
  const t = Math.max(0, Math.floor(ms));
  const h = Math.floor(t / 3600000);
  const m = Math.floor((t % 3600000) / 60000);
  const s = Math.floor((t % 60000) / 1000);
  const frac = t % 1000;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(frac).padStart(3, "0")}`;
}

function playBeep() {
  try {
    const AC =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    void ctx.resume().then(() => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      osc.type = "sine";
      const t0 = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
      osc.start(t0);
      osc.stop(t0 + 0.3);
      osc.onended = () => {
        void ctx.close();
      };
    });
  } catch {
    /* noop */
  }
}

export default function TimerStopwatch() {
  const [tab, setTab] = useState<Tab>("timer");

  const [hStr, setHStr] = useState("0");
  const [mStr, setMStr] = useState("0");
  const [sStr, setSStr] = useState("0");
  const [timerRemainingMs, setTimerRemainingMs] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerTotalMs, setTimerTotalMs] = useState(0);

  const timerRemainingRef = useRef(0);
  const timerLastFrameRef = useRef(0);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerFinishedRef = useRef(false);

  const [swDisplayMs, setSwDisplayMs] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const swBaseMsRef = useRef(0);
  const swStartedAtRef = useRef(0);
  const swIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [laps, setLaps] = useState<{ n: number; lapMs: number; totalMs: number }[]>([]);
  const lastLapTotalRef = useRef(0);

  const clearTimerInterval = useCallback(() => {
    if (timerIntervalRef.current !== null) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const clearSwInterval = useCallback(() => {
    if (swIntervalRef.current !== null) {
      clearInterval(swIntervalRef.current);
      swIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    timerRemainingRef.current = timerRemainingMs;
  }, [timerRemainingMs]);

  const readTimerInputs = useCallback(() => {
    let h = parseInt(hStr, 10);
    let m = parseInt(mStr, 10);
    let s = parseInt(sStr, 10);
    if (Number.isNaN(h)) h = 0;
    if (Number.isNaN(m)) m = 0;
    if (Number.isNaN(s)) s = 0;
    h = clamp(h, 0, 99);
    m = clamp(m, 0, 59);
    s = clamp(s, 0, 59);
    return { h, m, s, ms: parseDurationMs(h, m, s) };
  }, [hStr, mStr, sStr]);

  useEffect(() => {
    if (!timerRunning) return;
    timerFinishedRef.current = false;
    timerLastFrameRef.current = performance.now();
    timerIntervalRef.current = setInterval(() => {
      const now = performance.now();
      const dt = now - timerLastFrameRef.current;
      timerLastFrameRef.current = now;
      const prev = timerRemainingRef.current;
      if (prev <= 0) {
        clearTimerInterval();
        return;
      }
      const next = prev - dt;
      if (next <= 0 && !timerFinishedRef.current) {
        timerFinishedRef.current = true;
        timerRemainingRef.current = 0;
        setTimerRemainingMs(0);
        setTimerRunning(false);
        clearTimerInterval();
        playBeep();
        return;
      }
      timerRemainingRef.current = next;
      setTimerRemainingMs(next);
    }, 32);
    return () => {
      clearTimerInterval();
    };
  }, [timerRunning, clearTimerInterval]);

  const onChangeHours = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === "") {
      setHStr("");
      return;
    }
    const n = clamp(parseInt(v, 10) || 0, 0, 99);
    setHStr(String(n));
  }, []);

  const onChangeMinutes = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === "") {
      setMStr("");
      return;
    }
    const n = clamp(parseInt(v, 10) || 0, 0, 59);
    setMStr(String(n));
  }, []);

  const onChangeSeconds = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === "") {
      setSStr("");
      return;
    }
    const n = clamp(parseInt(v, 10) || 0, 0, 59);
    setSStr(String(n));
  }, []);

  const applyTimerInputsToState = useCallback(() => {
    const { h, m, s, ms } = readTimerInputs();
    setHStr(String(h));
    setMStr(String(m));
    setSStr(String(s));
    timerRemainingRef.current = ms;
    setTimerRemainingMs(ms);
    setTimerTotalMs(ms);
  }, [readTimerInputs]);

  const timerStart = useCallback(() => {
    if (timerRunning) return;
    const atZero = timerRemainingRef.current <= 0;
    if (atZero) {
      const { h, m, s, ms } = readTimerInputs();
      if (ms <= 0) return;
      setHStr(String(h));
      setMStr(String(m));
      setSStr(String(s));
      timerRemainingRef.current = ms;
      setTimerRemainingMs(ms);
      setTimerTotalMs(ms);
    }
    timerFinishedRef.current = false;
    timerLastFrameRef.current = performance.now();
    setTimerRunning(true);
  }, [timerRunning, readTimerInputs]);

  const timerPause = useCallback(() => {
    setTimerRunning(false);
  }, []);

  const timerReset = useCallback(() => {
    setTimerRunning(false);
    clearTimerInterval();
    timerFinishedRef.current = false;
    applyTimerInputsToState();
  }, [applyTimerInputsToState, clearTimerInterval]);

  useEffect(() => {
    if (!swRunning) return;
    swStartedAtRef.current = performance.now();
    swIntervalRef.current = setInterval(() => {
      const elapsed = swBaseMsRef.current + (performance.now() - swStartedAtRef.current);
      setSwDisplayMs(elapsed);
    }, 16);
    return () => {
      clearSwInterval();
    };
  }, [swRunning, clearSwInterval]);

  const swStart = useCallback(() => {
    if (swRunning) return;
    swStartedAtRef.current = performance.now();
    setSwRunning(true);
  }, [swRunning]);

  const swPauseResume = useCallback(() => {
    if (swRunning) {
      swBaseMsRef.current += performance.now() - swStartedAtRef.current;
      setSwDisplayMs(swBaseMsRef.current);
      setSwRunning(false);
      return;
    }
    swStartedAtRef.current = performance.now();
    setSwRunning(true);
  }, [swRunning]);

  const swReset = useCallback(() => {
    setSwRunning(false);
    clearSwInterval();
    swBaseMsRef.current = 0;
    setSwDisplayMs(0);
    setLaps([]);
    lastLapTotalRef.current = 0;
  }, [clearSwInterval]);

  const swLap = useCallback(() => {
    if (!swRunning && swBaseMsRef.current === 0 && swDisplayMs === 0) return;
    const total =
      swRunning ? swBaseMsRef.current + (performance.now() - swStartedAtRef.current) : swBaseMsRef.current;
    const lapMs = total - lastLapTotalRef.current;
    lastLapTotalRef.current = total;
    setLaps((prev) => [...prev, { n: prev.length + 1, lapMs, totalMs: total }]);
  }, [swRunning, swDisplayMs]);

  useEffect(() => {
    return () => {
      clearTimerInterval();
      clearSwInterval();
    };
  }, [clearTimerInterval, clearSwInterval]);

  const progressPct =
    timerTotalMs > 0 ? Math.min(100, Math.max(0, (timerRemainingMs / timerTotalMs) * 100)) : 0;

  return (
    <div className="space-y-6">
      <div className="flex gap-2 border-b border-border">
        <button
          type="button"
          onClick={() => setTab("timer")}
          className={
            tab === "timer"
              ? "-mb-px border-b-2 border-accent px-3 py-2 text-sm font-medium text-accent"
              : "-mb-px border-b-2 border-transparent px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          }
        >
          Timer
        </button>
        <button
          type="button"
          onClick={() => setTab("stopwatch")}
          className={
            tab === "stopwatch"
              ? "-mb-px border-b-2 border-accent px-3 py-2 text-sm font-medium text-accent"
              : "-mb-px border-b-2 border-transparent px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          }
        >
          Stopwatch
        </button>
      </div>

      {tab === "timer" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="timer-hours" className={labelCls}>
                Hours
              </label>
              <input
                id="timer-hours"
                type="number"
                min={0}
                max={99}
                value={hStr}
                onChange={onChangeHours}
                onBlur={() => {
                  if (hStr === "") setHStr("0");
                }}
                disabled={timerRunning}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="timer-minutes" className={labelCls}>
                Minutes
              </label>
              <input
                id="timer-minutes"
                type="number"
                min={0}
                max={59}
                value={mStr}
                onChange={onChangeMinutes}
                onBlur={() => {
                  if (mStr === "") setMStr("0");
                }}
                disabled={timerRunning}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="timer-seconds" className={labelCls}>
                Seconds
              </label>
              <input
                id="timer-seconds"
                type="number"
                min={0}
                max={59}
                value={sStr}
                onChange={onChangeSeconds}
                onBlur={() => {
                  if (sStr === "") setSStr("0");
                }}
                disabled={timerRunning}
                className={inputCls}
              />
            </div>
          </div>

          <div className="text-center text-4xl font-mono text-foreground tabular-nums">
            {formatHMS(timerRemainingMs)}
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-75 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={timerStart} disabled={timerRunning} className={btnPrimary}>
              Start
            </button>
            <button type="button" onClick={timerPause} disabled={!timerRunning} className={btnSecondary}>
              Pause
            </button>
            <button type="button" onClick={timerReset} className={btnSecondary}>
              Reset
            </button>
          </div>
        </div>
      )}

      {tab === "stopwatch" && (
        <div className="space-y-6">
          <div className="text-center text-4xl font-mono text-foreground tabular-nums">
            {formatStopwatch(swDisplayMs)}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={swStart}
              disabled={swRunning || swDisplayMs > 0}
              className={btnPrimary}
            >
              Start
            </button>
            <button
              type="button"
              onClick={swPauseResume}
              disabled={!swRunning && swDisplayMs === 0}
              className={btnSecondary}
            >
              {swRunning ? "Pause" : "Resume"}
            </button>
            <button type="button" onClick={swLap} className={btnSecondary}>
              Lap
            </button>
            <button type="button" onClick={swReset} className={btnSecondary}>
              Reset
            </button>
          </div>

          {laps.length > 0 && (
            <div className="overflow-hidden rounded-lg border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium">Lap</th>
                    <th className="px-3 py-2 font-medium">Lap time</th>
                    <th className="px-3 py-2 font-medium">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-foreground">
                  {laps.map((lap) => (
                    <tr key={lap.n}>
                      <td className="px-3 py-2 font-mono tabular-nums">{lap.n}</td>
                      <td className="px-3 py-2 font-mono tabular-nums">{formatStopwatch(lap.lapMs)}</td>
                      <td className="px-3 py-2 font-mono tabular-nums">{formatStopwatch(lap.totalMs)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
