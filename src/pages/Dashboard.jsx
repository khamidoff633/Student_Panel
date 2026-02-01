import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  ArrowRight,
  X,
  Sparkles,
  BookOpen,
  Target,
  Link as LinkIcon,
  Sigma,
  Languages,
  Dna,
  Landmark,
} from "lucide-react";

import { subjects, weekly, user } from "../data/mock";
import { Glass, Card, PrimaryButton, GhostButton, NeonButton } from "../components/ui.jsx";
import Toast from "../components/Toast.jsx";
import Pomodoro from "../components/Pomodoro.jsx";
import { pushSubjectPlan } from "../store/appStore.js";

const SUBJECT_META = {
  math: {
    icon: Sigma,
    stage: ["Boshlang‘ich", "Intermediate", "Sertifikat ready"],
    resources: [
      { label: "Daily practice: 20–30 misol", href: "#" },
      { label: "Formula sheet (demo)", href: "#" },
    ],
  },
  eng: {
    icon: Languages,
    stage: ["Boshlang‘ich", "Intermediate", "IELTS ready"],
    resources: [
      { label: "Listening: shadowing 10 min", href: "#" },
      { label: "Reading: 1 passage/day", href: "#" },
    ],
  },
  bio: {
    icon: Dna,
    stage: ["Boshlang‘ich", "Intermediate", "Test ready"],
    resources: [
      { label: "Diagram: jarayon chizish", href: "#" },
      { label: "Mixed test: 20–30", href: "#" },
    ],
  },
  his: {
    icon: Landmark,
    stage: ["Boshlang‘ich", "Intermediate", "Exam ready"],
    resources: [
      { label: "Timeline: yil–hodisa–natija", href: "#" },
      { label: "5 ta ‘Nega?’ savol", href: "#" },
    ],
  },
};

const GUIDES = {
  math: {
    title: "Matematika — sertifikat uchun yo‘l xarita",
    subtitle: "Kuchli baza + muntazam mashq = natija ✅",
    steps: [
      "Har kuni 45–60 daqiqa: 70% masala, 30% nazariya.",
      "Asosiy bo‘limlar: algebra, geometriya, funksiyalar, tenglamalar.",
      "Xato daftar: har xatoni yozib, 2–3 kunda qayta ishlash.",
      "Haftasiga 1 marta mini-test (30–40 daqiqa).",
      "Qiyin masalalarda: yechimni ko‘r → keyin o‘zing qayta yech.",
    ],
    tips: [
      "Bugun 1% yaxshilansang — 1 oyda katta farq bo‘ladi.",
      "Natija tez kelmaydi, lekin keladi. Sabr + reja.",
    ],
    mini: "Motivatsiya: “Katta natija — kichik odatlarning yig‘indisi.”",
  },
  eng: {
    title: "Ingliz tili — IELTS uchun reja",
    subtitle: "4 skill: Listening, Reading, Writing, Speaking 🎧📚✍️🗣️",
    steps: [
      "Har kuni 30 daqiqa Listening: short video + shadowing.",
      "Har kuni 20–30 daqiqa Reading: 1 passage + 10 ta yangi so‘z.",
      "Writing: haftasiga 3 marta (Task 1/2) + template bilan.",
      "Speaking: har kuni 10 daqiqa gapirish (telefon yozib eshitish).",
      "Vocabulary: kuniga 10 ta so‘z, ertasi kuni qaytarish.",
    ],
    tips: [
      "IELTS — bu marafon. Har kuni oz-ozdan, lekin to‘xtamasdan.",
      "Senga kerak bo‘lgan narsa: odat + nazorat (tracking).",
    ],
    mini: "Motivatsiya: “Til o‘rganish — o‘zingga investitsiya.”",
  },
  bio: {
    title: "Biologiya — kuchli tushuncha + amaliyot",
    subtitle: "Tizimlarni tushun, keyin testni oson yechasan 🧬",
    steps: [
      "Mavzuni 1 betga konspekt qil (faktlar emas, tushuncha).",
      "Diagram/rasm chiz: organlar, jarayonlar, sikllar.",
      "Kuniga 20–30 ta test: xato bo‘lsa izoh bilan yoz.",
      "Haftasiga 1 marta ‘mixed test’ (har xil mavzu).",
      "Video + textbook: ikkalasini aralashtirsang tez ketadi.",
    ],
    tips: [
      "Biologiya yodlash emas — bog‘lash. Sabab–oqibat.",
      "Har bir mavzuni ‘nima uchun?’ deb o‘zingdan so‘ra.",
    ],
    mini: "Motivatsiya: “Tushungan bilim — unutilmaydi.”",
  },
  his: {
    title: "Tarix — hikoya qilib o‘qisang yodda qoladi",
    subtitle: "Davrlar + sabablar + natijalar = aniq eslab qolish 🏛️",
    steps: [
      "Timeline tuz: yil–hodisa–natija (1 bet).",
      "Har mavzudan 5 ta savol: ‘Nega?’ ‘Nima bo‘ldi?’ ‘Natijasi?’",
      "Qisqa qaytarish: kuniga 10 daqiqa eski mavzu.",
      "1 haftada 1 marta test + xato daftar.",
      "Har davrni ‘film’ kabi tasavvur qil — yodda qoladi.",
    ],
    tips: [
      "Tarixda eng kuchli qurol — mantiq. Sabab–oqibat.",
      "Ko‘p o‘qish emas, to‘g‘ri qaytarish natija beradi.",
    ],
    mini: "Motivatsiya: “Tarixni bilgan odam kelajagini ham yaxshiroq quradi.”",
  },
};

function PremiumModalShell({ children, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} />

      {/* floating glow */}
      <div className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(900px_420px_at_50%_25%,rgba(168,85,247,.20),transparent_60%)]" />

      {children}
    </motion.div>
  );
}

function SubjectModal({ open, onClose, subjectId, subjectName, onStartPlan }) {
  const guide = GUIDES[subjectId];
  const meta = SUBJECT_META[subjectId];
  const Icon = meta?.icon || Sparkles;

  return (
    <AnimatePresence>
      {open && guide && (
        <PremiumModalShell onClose={onClose}>
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl rounded-3xl border border-white/10 backdrop-blur-2xl p-6
                       bg-white/10 bg-gradient-to-br from-white/14 via-white/9 to-white/6
                       shadow-[0_0_0_1px_rgba(255,255,255,.08),0_18px_60px_rgba(0,0,0,.60)]"
          >
            {/* shine */}
            <div className="pointer-events-none absolute inset-0 opacity-25 rounded-3xl bg-[radial-gradient(900px_260px_at_10%_10%,rgba(255,255,255,.18),transparent_60%)]" />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="text-xl font-bold flex items-center gap-2">
                  <Icon className="h-5 w-5" />
                  {guide.title}
                </div>
                <div className="mt-1 text-sm text-white/60">
                  {guide.subtitle} •{" "}
                  <span className="text-white/80 font-semibold">{subjectName}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 grid place-items-center transition"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mini roadmap + resources */}
            <div className="relative mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Mini roadmap
                </div>
                <div className="mt-3 space-y-2">
                  {meta?.stage?.map((x) => (
                    <div
                      key={x}
                      className="text-sm text-white/80 rounded-xl bg-white/6 border border-white/10 p-2"
                    >
                      {x}
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 rounded-2xl bg-white/10 border border-white/10 p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <LinkIcon className="h-4 w-4" />
                  Resource (demo)
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {meta?.resources?.map((r) => (
                    <a
                      key={r.label}
                      href={r.href}
                      className="text-sm text-white/80 rounded-xl bg-white/6 border border-white/10 p-3 hover:bg-white/10 transition"
                    >
                      {r.label}
                      <div className="text-xs text-white/45 mt-1">link (backend keyin)</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Reja (qadamlar)
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/80 list-disc pl-5">
                  {guide.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
                <div className="text-sm font-semibold flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Motivatsiya
                </div>

                <div className="mt-3 space-y-3 text-sm text-white/80">
                  {guide.tips.map((t, i) => (
                    <div key={i} className="rounded-xl bg-white/6 border border-white/10 p-3">
                      {t}
                    </div>
                  ))}
                  <div className="rounded-xl bg-gradient-to-r from-fuchsia-500/22 to-indigo-500/22 border border-white/10 p-3 font-semibold">
                    {guide.mini}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-5 flex flex-wrap gap-3">
              <PrimaryButton
                onClick={() => {
                  onStartPlan(subjectId);
                  onClose();
                }}
              >
                Start plan (3 task qo‘shilsin)
              </PrimaryButton>
              <GhostButton onClick={onClose}>Yopish</GhostButton>
            </div>
          </motion.div>
        </PremiumModalShell>
      )}
    </AnimatePresence>
  );
}

const QUICK = {
  focus: {
    title: "FOCUS 🎯",
    text: "Bugun 1 ta asosiy vazifani tanla. 25 daqiqa ishlaymiz. Telefonni chetga qo‘y. Oxirida o‘zingni 1% yaxshi qil.",
  },
  planner: {
    title: "PLANNER 🗓️",
    text: "Kunni 3 blokka bo‘l: O‘qish / Dam / Takrorlash. Har blokga 1–2 ta vazifa yoz.",
  },
  notes: {
    title: "NOTES 📝",
    text: "Har mavzudan 5 qator: Nima? Nega? Qanday? Misol? Xulosa? Shu format yodda qoldiradi.",
  },
  goals: {
    title: "GOALS 🚀",
    text: "Katta maqsadni kichik odatlarga bo‘l: IELTS 7.0 → 10 so‘z + 1 reading + 10 min speaking (har kuni).",
  },
};

function QuickModal({ openKey, onClose, onPomodoroDone }) {
  const data = openKey ? QUICK[openKey] : null;

  return (
    <AnimatePresence>
      {openKey && data && (
        <PremiumModalShell onClose={onClose}>
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl rounded-3xl border border-white/10 backdrop-blur-2xl p-6
                       bg-white/10 bg-gradient-to-br from-white/14 via-white/9 to-white/6
                       shadow-[0_0_0_1px_rgba(255,255,255,.08),0_18px_60px_rgba(0,0,0,.60)]"
          >
            <div className="pointer-events-none absolute inset-0 opacity-25 rounded-3xl bg-[radial-gradient(900px_260px_at_10%_10%,rgba(255,255,255,.18),transparent_60%)]" />

            <div className="relative flex items-start justify-between gap-3">
              <div>
                <div className="text-xl font-bold">{data.title}</div>
                <div className="mt-2 text-sm text-white/70 leading-relaxed">{data.text}</div>
              </div>

              <button
                onClick={onClose}
                className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 grid place-items-center transition"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {openKey === "focus" && (
              <div className="relative mt-5">
                <Pomodoro onDone={onPomodoroDone} />
              </div>
            )}

            <div className="relative mt-5 flex gap-3">
              <PrimaryButton onClick={onClose}>OK</PrimaryButton>
              <GhostButton onClick={onClose}>Yopish</GhostButton>
            </div>
          </motion.div>
        </PremiumModalShell>
      )}
    </AnimatePresence>
  );
}

export default function Dashboard() {
  const nav = useNavigate();
  const [selected, setSelected] = useState(null);
  const [quickOpen, setQuickOpen] = useState(null);
  const [toast, setToast] = useState(null);

  const selectedSubject = useMemo(
    () => subjects.find((s) => s.id === selected),
    [selected]
  );

  function startPlan(subjectId) {
    pushSubjectPlan(subjectId);
    setToast({ title: "✅ Plan qo‘shildi", text: "Vazifalar bo‘limiga 3 ta task avtomatik qo‘shildi." });
    nav("/tasks");
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Glass className="p-7 relative overflow-hidden">
            <div className="absolute inset-0 opacity-70 bg-gradient-to-br from-indigo-500/18 via-fuchsia-500/12 to-amber-400/10" />
            <div className="relative">
              <div className="text-3xl font-bold">Salom, {user.name}! 👋</div>
              <div className="mt-2 text-white/70">Bugungi o‘quv vazifalaringizni boshqaring.</div>

              <div className="mt-5 flex flex-wrap gap-3 items-center">
                <PrimaryButton onClick={() => nav("/tasks")}>
                  <Plus className="h-4 w-4" />
                  Yangi vazifa
                </PrimaryButton>
                <GhostButton onClick={() => nav("/tasks")}>
                  Barcha vazifalar <ArrowRight className="h-4 w-4" />
                </GhostButton>
                <div className="ml-auto hidden md:block text-xs text-white/60">
                  🔥 Streak: <span className="text-white/90 font-semibold">{user.streak}</span> kun
                </div>
              </div>
            </div>
          </Glass>

          {/* SUBJECTS clickable + premium watermark */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjects.map((s) => {
              const p = Math.round((s.done / s.total) * 100);
              const WIcon = SUBJECT_META[s.id]?.icon || Sparkles;

              return (
                <div key={s.id} onClick={() => setSelected(s.id)} className="cursor-pointer">
                  <Card className="p-5 relative overflow-hidden hover:shadow-[0_0_30px_rgba(168,85,247,.18)]">
                    <div className={`absolute inset-0 bg-gradient-to-br ${s.tone}`} />
                    {/* shine layer */}
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(700px_220px_at_10%_10%,rgba(255,255,255,.12),transparent_55%)]" />
                    {/* watermark */}
                    <WIcon className="absolute -right-6 -bottom-6 h-32 w-32 opacity-[0.18] blur-[0.2px]" />

                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-semibold">{s.name}</div>
                        <div className="text-xs text-white/70">{s.done}/{s.total}</div>
                      </div>

                      <div className="mt-4 h-2 rounded-full bg-white/15 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-white/70 to-white/35"
                          style={{ width: `${p}%` }}
                        />
                      </div>
                      <div className="mt-2 text-xs text-white/60">{p}%</div>

                      <div className="mt-3 text-xs text-white/60">
                        Bos → {s.name} yo‘l xarita + resurs ✅
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>

          <Glass className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-xl font-semibold">Haftalik Statistika</div>
              <div className="text-xs text-white/60">7 kun</div>
            </div>
            <div className="mt-4 flex items-end gap-3 h-28">
              {weekly.map((w) => (
                <div key={w.d} className="flex flex-col items-center gap-2">
                  <div className="w-6 rounded-xl bg-white/22 hover:bg-white/30 transition" style={{ height: `${w.v}%` }} />
                  <div className="text-[10px] text-white/55">{w.d}</div>
                </div>
              ))}
            </div>
          </Glass>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <Glass className="p-6">
            <div className="text-xl font-semibold">Tezkor panel</div>
            <div className="mt-2 text-white/70 text-sm">
              Hover qilsa neon yonadi, bosganda modal chiqadi ✅
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <NeonButton onClick={() => setQuickOpen("focus")}>Focus</NeonButton>
              <NeonButton onClick={() => setQuickOpen("planner")}>Planner</NeonButton>
              <NeonButton onClick={() => setQuickOpen("notes")}>Notes</NeonButton>
              <NeonButton onClick={() => setQuickOpen("goals")}>Goals</NeonButton>
            </div>
          </Glass>

          <Glass className="p-6">
            <div className="text-xl font-semibold">Bugungi maqsad</div>
            <div className="mt-3 rounded-2xl bg-white/10 border border-white/10 p-4">
              <div className="text-sm font-medium">✅ 2 ta task tugat</div>
              <div className="text-xs text-white/60 mt-1">Kichik qadamlar = katta natija</div>
            </div>
          </Glass>
        </div>
      </div>

      {/* Modals */}
      <SubjectModal
        open={!!selected}
        onClose={() => setSelected(null)}
        subjectId={selected}
        subjectName={selectedSubject?.name || ""}
        onStartPlan={startPlan}
      />

      <QuickModal
        openKey={quickOpen}
        onClose={() => setQuickOpen(null)}
        onPomodoroDone={(mode) => {
          setToast({
            title: mode === "focus" ? "🔥 Focus tugadi" : "🧠 Break tugadi",
            text: mode === "focus" ? "Endi 5 min break!" : "Yana focusga qaytamiz!",
          });
        }}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
