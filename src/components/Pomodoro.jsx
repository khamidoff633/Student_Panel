import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Glass, PrimaryButton, GhostButton } from "./ui.jsx";

function fmt(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const ss = (s % 60).toString().padStart(2, "0");
  return `${m}:${ss}`;
}

export default function Pomodoro({ onDone }) {
  const [mode, setMode] = useState("focus"); // focus | break
  const [running, setRunning] = useState(false);

  const total = useMemo(() => (mode === "focus" ? 25 * 60 : 5 * 60), [mode]);
  const [sec, setSec] = useState(total);

  useEffect(() => setSec(total), [total]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSec((x) => x - 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (sec > 0) return;
    setRunning(false);
    if (mode === "focus") {
      setMode("break");
      onDone?.("focus");
    } else {
      setMode("focus");
      onDone?.("break");
    }
  }, [sec, mode, onDone]);

  const progress = Math.max(0, Math.min(1, (total - sec) / total));

  // SVG ring
  const r = 44;
  const c = 2 * Math.PI * r;
  const dash = Math.round(c * progress);

  return (
    <Glass className="p-5">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Pomodoro</div>
        <div className="text-xs text-white/60">{mode === "focus" ? "Focus 25m" : "Break 5m"}</div>
      </div>

      <div className="mt-4 grid place-items-center">
        <div className="relative h-28 w-28">
          <svg className="h-28 w-28 -rotate-90">
            <circle cx="56" cy="56" r={r} fill="transparent" stroke="rgba(255,255,255,.10)" strokeWidth="10" />
            <circle
              cx="56"
              cy="56"
              r={r}
              fill="transparent"
              stroke="rgba(168,85,247,.85)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${c - dash}`}
            />
          </svg>

          <div className="absolute inset-0 grid place-items-center">
            <div className="text-2xl font-bold">{fmt(Math.max(0, sec))}</div>
          </div>
        </div>
      </div>

      <div className="mt-5 h-2 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-fuchsia-400/70 to-indigo-400/70" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>

      <div className="mt-4 flex gap-3">
        <PrimaryButton className="w-full" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {running ? "Pause" : "Start"}
        </PrimaryButton>

        <GhostButton
          className="w-full"
          onClick={() => {
            setRunning(false);
            setSec(total);
          }}
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </GhostButton>
      </div>
    </Glass>
  );
}
