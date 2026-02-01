import { useMemo } from "react";
import { Trophy, Flame, Star, BadgeCheck, User as UserIcon } from "lucide-react";
import { Glass, Card, Chip, PrimaryButton, GhostButton } from "../components/ui.jsx";
import { user } from "../data/mock";

const TASKS_KEY = "premium_tasks_v1";

function loadTasks() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function levelFromXP(xp) {
  // simple curve
  const level = Math.floor(xp / 250) + 1;
  const nextXP = level * 250;
  const prevXP = (level - 1) * 250;
  const pct = Math.round(((xp - prevXP) / (nextXP - prevXP)) * 100);
  return { level, nextXP, prevXP, pct: Math.max(0, Math.min(100, pct)) };
}

export default function Profile() {
  const tasks = useMemo(loadTasks, []);

  const done = tasks.filter((t) => t.done).length;
  const total = tasks.length;

  const xp = useMemo(() => {
    const base = done * 25; // each done task = 25 XP
    const streakBonus = (user?.streak || 0) * 8;
    return base + streakBonus;
  }, [done]);

  const lev = useMemo(() => levelFromXP(xp), [xp]);

  const achievements = useMemo(() => {
    return [
      { key: "a1", title: "1 ta task tugadi", ok: done >= 1, icon: BadgeCheck },
      { key: "a2", title: "10 ta task tugadi", ok: done >= 10, icon: Trophy },
      { key: "a3", title: "7 kun streak", ok: (user?.streak || 0) >= 7, icon: Flame },
      { key: "a4", title: "1000 XP", ok: xp >= 1000, icon: Star },
    ];
  }, [done, xp]);

  return (
    <div className="space-y-6">
      <Glass className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-white/10 border border-white/10 grid place-items-center">
              <UserIcon className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{user?.name || "Student"}</div>
              <div className="text-sm text-white/60">Portfolio vibe • frontend-only profile ✅</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Chip active>Level {lev.level}</Chip>
            <Chip active>XP {xp}</Chip>
            <Chip active>🔥 Streak {user?.streak || 0}</Chip>
          </div>
        </div>
      </Glass>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Glass className="lg:col-span-2 p-6">
          <div className="text-xl font-semibold">XP / Level progress</div>

          <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between text-sm text-white/70">
              <div>Level {lev.level}</div>
              <div>
                {xp}/{lev.nextXP} XP
              </div>
            </div>

            <div className="mt-3 h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-fuchsia-500/80 to-indigo-500/80"
                style={{ width: `${lev.pct}%` }}
              />
            </div>

            <div className="mt-3 text-xs text-white/60">
              Next level uchun: {Math.max(0, lev.nextXP - xp)} XP
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-5">
              <div className="text-sm text-white/60">Tasks done</div>
              <div className="mt-1 text-2xl font-bold">{done}</div>
              <div className="mt-1 text-xs text-white/55">Total: {total}</div>
            </Card>

            <Card className="p-5">
              <div className="text-sm text-white/60">Motivation</div>
              <div className="mt-2 text-sm text-white/80 leading-relaxed">
                “Bugun qilgan kichik ishlaring — ertangi katta natijang.” ✨
              </div>
            </Card>
          </div>
        </Glass>

        <Glass className="p-6">
          <div className="text-xl font-semibold">Achievements 🏅</div>
          <div className="mt-2 text-sm text-white/60">Badge’lar avtomatik ochiladi</div>

          <div className="mt-4 space-y-3">
            {achievements.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.key}
                  className={`rounded-2xl border p-4 ${
                    a.ok ? "bg-emerald-500/10 border-emerald-400/20" : "bg-white/5 border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5" />
                    <div className="text-sm font-semibold">{a.title}</div>
                    <div className="ml-auto text-xs text-white/60">{a.ok ? "Unlocked ✅" : "Locked 🔒"}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex gap-3">
            <PrimaryButton className="w-full" onClick={() => alert("🔥 Keyin backend bilan real profile saqlaymiz")}>
              Save (demo)
            </PrimaryButton>
            <GhostButton className="w-full" onClick={() => alert("🚀 Keyingi: real auth + DB")}>
              Next
            </GhostButton>
          </div>
        </Glass>
      </div>
    </div>
  );
}
