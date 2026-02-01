import { useEffect, useMemo, useState } from "react";
import { Plus, Calendar, Target, Trash2 } from "lucide-react";
import { Glass, Card, PrimaryButton, GhostButton, Chip } from "../components/ui.jsx";

const GOALS_KEY = "premium_goals_v1";

const DEFAULT_GOALS = [
  {
    id: "g1",
    title: "IELTS 7.0 olish",
    deadline: "2026-06-01",
    progress: 20,
    quote: "Har kuni 1% — bir oyda katta farq.",
    tag: "English",
  },
  {
    id: "g2",
    title: "Matematika sertifikat",
    deadline: "2026-05-15",
    progress: 35,
    quote: "Masala yechish — kuchli odat. Odat — natija.",
    tag: "Math",
  },
];

function loadGoals() {
  try {
    const raw = localStorage.getItem(GOALS_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_GOALS;
  } catch {
    return DEFAULT_GOALS;
  }
}

export default function Goals() {
  const [goals, setGoals] = useState(loadGoals);

  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [tag, setTag] = useState("General");
  const [progress, setProgress] = useState(10);

  useEffect(() => {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  }, [goals]);

  function addGoal(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const id = "g" + Math.random().toString(16).slice(2);
    setGoals((prev) => [
      {
        id,
        title: title.trim(),
        deadline: deadline || "",
        progress: Number(progress) || 0,
        quote: "Kichik odatlar → katta natija.",
        tag,
      },
      ...prev,
    ]);

    setTitle("");
    setDeadline("");
    setTag("General");
    setProgress(10);
  }

  function removeGoal(id) {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }

  function updateProgress(id, val) {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, progress: val } : g)));
  }

  const buckets = useMemo(() => {
    const map = {};
    goals.forEach((g) => {
      map[g.tag] = map[g.tag] || [];
      map[g.tag].push(g);
    });
    return map;
  }, [goals]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Glass className="lg:col-span-2 p-6">
        <div className="text-2xl font-bold flex items-center gap-2">
          <Target className="h-5 w-5" />
          Goals
        </div>
        <div className="mt-1 text-sm text-white/60">Long-term maqsadlar • frontend-only ✅</div>

        <div className="mt-5 space-y-6">
          {Object.keys(buckets).length === 0 ? (
            <div className="text-sm text-white/60">Goal yo‘q 😅</div>
          ) : (
            Object.entries(buckets).map(([tagName, arr]) => (
              <div key={tagName}>
                <div className="flex items-center gap-2">
                  <div className="text-lg font-semibold">{tagName}</div>
                  <Chip active>{arr.length}</Chip>
                </div>

                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {arr.map((g) => (
                    <Card key={g.id} className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-lg font-semibold">{g.title}</div>
                          <div className="mt-2 text-xs text-white/60 flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Deadline: {g.deadline || "—"}
                          </div>
                        </div>
                        <button
                          onClick={() => removeGoal(g.id)}
                          className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 grid place-items-center transition"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 text-xs text-white/60">Progress: {g.progress}%</div>
                      <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-fuchsia-500/80 to-indigo-500/80"
                          style={{ width: `${g.progress}%` }}
                        />
                      </div>

                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={g.progress}
                        onChange={(e) => updateProgress(g.id, Number(e.target.value))}
                        className="mt-3 w-full"
                      />

                      <div className="mt-3 text-sm text-white/80 italic">“{g.quote}”</div>
                    </Card>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </Glass>

      <Glass className="p-6">
        <div className="text-xl font-bold">Yangi goal</div>
        <div className="mt-2 text-sm text-white/60">Add + progress slider + save ✅</div>

        <form onSubmit={addGoal} className="mt-4 space-y-3">
          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
            <div className="text-xs text-white/60 mb-1">Goal nomi</div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white"
              placeholder="Masalan: IELTS 7.0"
            />
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
            <div className="text-xs text-white/60 mb-1">Deadline</div>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white"
            />
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
            <div className="text-xs text-white/60 mb-2">Tag</div>
            <div className="flex flex-wrap gap-2">
              {["General", "English", "Math", "Science", "History"].map((t) => (
                <Chip key={t} active={tag === t} type="button" onClick={() => setTag(t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
            <div className="text-xs text-white/60 mb-2">Initial progress: {progress}%</div>
            <input type="range" min="0" max="100" value={progress} onChange={(e) => setProgress(e.target.value)} className="w-full" />
          </div>

          <PrimaryButton className="w-full">
            <Plus className="h-4 w-4" />
            Qo‘shish
          </PrimaryButton>

          <GhostButton
            type="button"
            className="w-full"
            onClick={() => {
              localStorage.removeItem(GOALS_KEY);
              setGoals(DEFAULT_GOALS);
            }}
          >
            Reset (demo)
          </GhostButton>
        </form>
      </Glass>
    </div>
  );
}
