import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Search, CheckCircle2, Circle, Filter, Calendar, Flame } from "lucide-react";
import { Glass, Card, PrimaryButton, GhostButton, Chip } from "../components/ui.jsx";
import Toast from "../components/Toast.jsx";

import { initialTasks } from "../data/mock";
import {
  loadTasks,
  saveTasks,
  awardXP,
  updateStreakOnDone,
  checkAchievements,
} from "../store/appStore.js";

export default function Tasks() {
  const [toast, setToast] = useState(null);

  // v2 storage; fallback = initialTasks
  const [tasks, setTasks] = useState(() => loadTasks(initialTasks));

  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all"); // all | todo | done | today

  const [title, setTitle] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [time, setTime] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [todayPick, setTodayPick] = useState(false);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const filtered = useMemo(() => {
    return tasks
      .filter((t) => (filter === "all" ? true : filter === "done" ? t.done : filter === "todo" ? !t.done : !!t.todayPick))
      .filter((t) => (t.title + " " + (t.subjectName || t.subject || "")).toLowerCase().includes(q.toLowerCase()));
  }, [tasks, q, filter]);

  const stats = useMemo(() => {
    const done = tasks.filter((t) => t.done).length;
    return { done, total: tasks.length };
  }, [tasks]);

  function toggleDone(id) {
    setTasks((prev) => {
      const next = prev.map((t) => {
        if (t.id !== id) return t;
        const newDone = !t.done;

        // XP + streak faqat "done" bo‘lganda beramiz
        if (newDone) {
          const xp = 10 + Math.floor(Math.random() * 21); // 10–30
          awardXP(xp);
          const meta = updateStreakOnDone();
          checkAchievements();

          setToast({
            title: `✅ +${xp} XP`,
            text: `Streak: ${meta.streak} kun 🔥`,
          });
        }

        return { ...t, done: newDone };
      });

      return next;
    });
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setToast({ title: "🗑️ O‘chirildi", text: "Task o‘chirildi" });
  }

  function toggleToday(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, todayPick: !t.todayPick } : t)));
  }

  function addTask(e) {
    e.preventDefault();
    if (!title.trim() || !subjectName.trim()) return;

    const id = "t" + Math.random().toString(16).slice(2);
    const newTask = {
      id,
      title: title.trim(),
      subjectName: subjectName.trim(),
      time: time.trim() || "Bugun",
      deadline: deadline.trim() || "",
      priority,
      todayPick,
      done: false,
      desc: "Yangi vazifa",
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);

    setTitle("");
    setSubjectName("");
    setTime("");
    setDeadline("");
    setPriority("Medium");
    setTodayPick(false);

    setToast({ title: "✅ Qo‘shildi", text: "Yangi vazifa yaratildi" });
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LIST */}
        <Glass className="lg:col-span-2 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-2xl font-bold">Vazifalar</div>
              <div className="mt-1 text-sm text-white/60">
                {stats.done}/{stats.total} bajarildi
              </div>
            </div>

            <div className="w-full max-w-sm">
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-white/60" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Qidirish..."
                  className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/40"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 text-xs text-white/60 mr-1">
              <Filter className="h-4 w-4" /> Filter:
            </div>
            <Chip active={filter === "all"} onClick={() => setFilter("all")}>All</Chip>
            <Chip active={filter === "todo"} onClick={() => setFilter("todo")}>Todo</Chip>
            <Chip active={filter === "done"} onClick={() => setFilter("done")}>Done</Chip>
            <Chip active={filter === "today"} onClick={() => setFilter("today")}>Bugun</Chip>
          </div>

          <div className="mt-5 space-y-3">
            {filtered.map((t) => (
              <Card key={t.id} className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold">{t.subjectName || t.subject}</span>
                      <span className="text-[11px] text-white/60">• {t.priority}</span>
                      <span className="text-[11px] text-white/60">• {t.time}</span>

                      {t.deadline && (
                        <span className="text-[11px] text-white/60 inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {t.deadline}
                        </span>
                      )}

                      {t.todayPick && (
                        <span className="text-[11px] text-amber-200/90 inline-flex items-center gap-1">
                          <Flame className="h-3 w-3" /> Bugun
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/tasks/${t.id}`}
                      className="block mt-1 text-sm text-white/80 hover:text-white underline underline-offset-4 truncate"
                      title={t.title}
                    >
                      {t.title}
                    </Link>
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleToday(t.id)}
                      className={`h-10 px-3 rounded-xl border transition text-sm ${
                        t.todayPick
                          ? "bg-amber-500/20 border-amber-300/25 hover:bg-amber-500/25"
                          : "bg-white/10 border-white/10 hover:bg-white/15"
                      }`}
                      title="Bugun qilaman"
                    >
                      Bugun
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleDone(t.id)}
                      className={`h-10 w-10 rounded-xl border grid place-items-center transition ${
                        t.done
                          ? "bg-emerald-500/20 border-emerald-300/25"
                          : "bg-white/10 border-white/10 hover:bg-white/15"
                      }`}
                      title="Done"
                    >
                      {t.done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => removeTask(t.id)}
                      className="h-10 px-3 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 transition text-sm"
                      title="Delete"
                    >
                      Del
                    </motion.button>
                  </div>
                </div>
              </Card>
            ))}

            {filtered.length === 0 && (
              <div className="text-sm text-white/60 py-10 text-center">
                Hech narsa topilmadi 😅
              </div>
            )}
          </div>
        </Glass>

        {/* ADD */}
        <Glass className="p-6">
          <div className="text-xl font-bold">Yangi vazifa</div>
          <div className="mt-2 text-sm text-white/60">
            CRUD + XP + Streak ✅
          </div>

          <form onSubmit={addTask} className="mt-4 space-y-3">
            <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
              <div className="text-xs text-white/60 mb-1">Vazifa nomi</div>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white"
                placeholder="Masalan: Unit 7 mashqlar"
              />
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
              <div className="text-xs text-white/60 mb-1">Fan</div>
              <input
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white"
                placeholder="Masalan: Ingliz tili"
              />
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
              <div className="text-xs text-white/60 mb-1">Vaqt</div>
              <input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white"
                placeholder="Masalan: Ertaga 15:00"
              />
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
              <div className="text-xs text-white/60 mb-1">Deadline (ixtiyoriy)</div>
              <input
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-white"
                placeholder="Masalan: 2026-02-05"
              />
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3">
              <div className="text-xs text-white/60 mb-2">Priority</div>
              <div className="flex gap-2">
                {["Low", "Medium", "High"].map((p) => (
                  <Chip key={p} active={priority === p} onClick={() => setPriority(p)} type="button">
                    {p}
                  </Chip>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-white/70">
              <input
                type="checkbox"
                checked={todayPick}
                onChange={(e) => setTodayPick(e.target.checked)}
              />
              Bugun qilaman ✅
            </label>

            <PrimaryButton className="w-full">
              <Plus className="h-4 w-4" />
              Saqlash
            </PrimaryButton>

            <GhostButton
              type="button"
              className="w-full"
              onClick={() => {
                setTasks(initialTasks);
                setToast({ title: "♻️ Reset", text: "Demo tasklar qayta tiklandi" });
              }}
            >
              Reset (demo)
            </GhostButton>
          </form>
        </Glass>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
