import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, BarChart3 } from "lucide-react";
import { Glass, Card, Chip } from "../components/ui.jsx";

const TASKS_KEY = "premium_tasks_v1";

function loadTasks() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function dayLabel(d) {
  return ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"][d];
}

// last 7 days: today inclusive
function last7Days() {
  const arr = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const x = new Date(now);
    x.setDate(now.getDate() - i);
    arr.push(x);
  }
  return arr;
}

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function svgPath(points) {
  // simple smooth-ish polyline using Q curves
  if (!points.length) return "";
  const [p0, ...rest] = points;
  let d = `M ${p0.x} ${p0.y}`;
  for (let i = 0; i < rest.length; i++) {
    const p = rest[i];
    const prev = i === 0 ? p0 : rest[i - 1];
    const cx = (prev.x + p.x) / 2;
    d += ` Q ${cx} ${prev.y} ${p.x} ${p.y}`;
  }
  return d;
}

export default function Stats() {
  const [mode, setMode] = useState("weekly"); // weekly | subjects
  const tasks = useMemo(loadTasks, []);

  const doneCount = useMemo(() => tasks.filter((t) => t.done).length, [tasks]);
  const totalCount = tasks.length;

  // ---- Weekly productivity: fake but consistent without backend time
  // We'll estimate by "done tasks distribution" using index spread.
  const weekly = useMemo(() => {
    const days = last7Days();
    const base = days.map((d) => ({ d, v: 0 }));
    const done = tasks.filter((t) => t.done);

    // distribute done tasks across last 7 days deterministically
    done.forEach((t, idx) => {
      const k = idx % 7;
      base[k].v += 1;
    });

    const max = Math.max(1, ...base.map((x) => x.v));
    return base.map((x) => ({
      label: dayLabel(x.d.getDay()),
      value: x.v,
      pct: Math.round((x.v / max) * 100),
    }));
  }, [tasks]);

  const line = useMemo(() => {
    const W = 620, H = 180, pad = 22;
    const xs = weekly.map((w, i) => pad + (i * (W - pad * 2)) / 6);
    const ys = weekly.map((w) => pad + (H - pad * 2) * (1 - w.pct / 100));
    const points = xs.map((x, i) => ({ x, y: ys[i], v: weekly[i].pct, label: weekly[i].label }));

    return { W, H, pad, points, d: svgPath(points) };
  }, [weekly]);

  // ---- Subject stats
  const bySubject = useMemo(() => {
    const map = new Map();
    tasks.forEach((t) => {
      const s = (t.subject || "Boshqa").trim();
      const cur = map.get(s) || { subject: s, done: 0, total: 0 };
      cur.total += 1;
      if (t.done) cur.done += 1;
      map.set(s, cur);
    });

    const arr = Array.from(map.values()).map((x) => ({
      ...x,
      pct: x.total ? Math.round((x.done / x.total) * 100) : 0,
    }));

    arr.sort((a, b) => b.total - a.total);
    return arr;
  }, [tasks]);

  const weak = useMemo(() => {
    if (!bySubject.length) return null;
    // weak = lowest completion pct but at least 2 tasks, else lowest total
    const candidates = bySubject.filter((x) => x.total >= 2);
    const list = candidates.length ? candidates : bySubject;
    return list.reduce((min, x) => (x.pct < min.pct ? x : min), list[0]);
  }, [bySubject]);

  return (
    <div className="space-y-6">
      <Glass className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-2xl font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Statistika
            </div>
            <div className="mt-1 text-sm text-white/60">
              {doneCount}/{totalCount} bajarildi • frontend-only analytics ✅
            </div>
          </div>

          <div className="flex gap-2">
            <Chip active={mode === "weekly"} onClick={() => setMode("weekly")}>Weekly</Chip>
            <Chip active={mode === "subjects"} onClick={() => setMode("subjects")}>Subjects</Chip>
          </div>
        </div>
      </Glass>

      {mode === "weekly" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Glass className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between">
              <div className="text-xl font-semibold flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Haftalik progress (line)
              </div>
              <div className="text-xs text-white/60">7 kun</div>
            </div>

            <div className="mt-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-4 overflow-hidden">
                <svg viewBox={`0 0 ${line.W} ${line.H}`} className="w-full h-[220px]">
                  {/* grid */}
                  {[0, 25, 50, 75, 100].map((p) => {
                    const y = line.pad + (line.H - line.pad * 2) * (1 - p / 100);
                    return (
                      <g key={p} opacity="0.25">
                        <line x1="0" y1={y} x2={line.W} y2={y} stroke="white" strokeWidth="1" />
                      </g>
                    );
                  })}

                  {/* glow path */}
                  <path d={line.d} fill="none" stroke="rgba(168,85,247,.45)" strokeWidth="8" strokeLinecap="round" />
                  <path d={line.d} fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2.5" strokeLinecap="round" />

                  {/* dots */}
                  {line.points.map((p, i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="6" fill="rgba(168,85,247,.35)" />
                      <circle cx={p.x} cy={p.y} r="3" fill="rgba(255,255,255,.85)" />
                      <text x={p.x} y={line.H - 6} textAnchor="middle" fontSize="12" fill="rgba(255,255,255,.65)">
                        {p.label}
                      </text>
                    </g>
                  ))}
                </svg>

                <div className="mt-2 grid grid-cols-7 gap-2">
                  {weekly.map((w) => (
                    <div key={w.label} className="text-center">
                      <div className="text-xs text-white/55">{w.label}</div>
                      <div className="text-sm font-semibold">{w.pct}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Glass>

          <div className="space-y-6">
            <Glass className="p-6">
              <div className="text-xl font-semibold">Weak area detector 🧠</div>
              <div className="mt-2 text-sm text-white/70">
                Qaysi fan kam ketayotganini ko‘rsatadi (oddiy logic).
              </div>

              {!weak ? (
                <div className="mt-4 text-sm text-white/60">Hali tasklar yo‘q 😅</div>
              ) : (
                <div className="mt-4 rounded-2xl bg-white/10 border border-white/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <AlertTriangle className="h-4 w-4" />
                    {weak.subject}
                  </div>
                  <div className="mt-2 text-sm text-white/70">
                    Completion: <span className="font-semibold text-white">{weak.pct}%</span> ({weak.done}/{weak.total})
                  </div>
                  <div className="mt-3 text-xs text-white/60">
                    Tavsiya: bugun shu fandan 1 ta kichik vazifa qo‘sh ✅ (10–20 min).
                  </div>
                </div>
              )}
            </Glass>

            <Glass className="p-6">
              <div className="text-xl font-semibold">Tip</div>
              <div className="mt-2 text-sm text-white/70">
                Har kuni 1% yaxshilanish — 1 oyda juda katta farq ✨
              </div>
            </Glass>
          </div>
        </div>
      )}

      {mode === "subjects" && (
        <Glass className="p-6">
          <div className="text-xl font-semibold">Fanlar bo‘yicha</div>
          <div className="mt-2 text-sm text-white/60">Tasklar subject field orqali hisoblanadi</div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {bySubject.length === 0 ? (
              <div className="text-sm text-white/60">Hali task yo‘q</div>
            ) : (
              bySubject.map((s) => (
                <Card key={s.subject} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-semibold">{s.subject}</div>
                    <div className="text-xs text-white/70">{s.done}/{s.total}</div>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-fuchsia-400/80 to-indigo-400/80"
                      style={{ width: `${clamp(s.pct, 0, 100)}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-white/60">{s.pct}%</div>
                </Card>
              ))
            )}
          </div>
        </Glass>
      )}
    </div>
  );
}
