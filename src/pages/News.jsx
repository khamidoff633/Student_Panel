import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, Search, X, Clock3, Tag } from "lucide-react";
import { Glass, Card, Chip, PrimaryButton, GhostButton } from "../components/ui.jsx";
import { newsItems } from "../data/mock";

function NewsModal({ open, onClose, item }) {
  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm grid place-items-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_18px_60px_rgba(0,0,0,.55)] p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xl font-bold flex items-center gap-2">
                  <Newspaper className="h-5 w-5" />
                  {item.title}
                </div>
                <div className="mt-1 text-sm text-white/60 flex flex-wrap gap-2 items-center">
                  <span className="inline-flex items-center gap-1">
                    <Tag className="h-4 w-4" /> {item.tag}
                  </span>
                  <span className="opacity-50">•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-4 w-4" /> {item.minutes} min read
                  </span>
                  <span className="opacity-50">•</span>
                  <span>{item.date}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 grid place-items-center transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-white/10 border border-white/10 p-4 text-sm text-white/75 leading-relaxed">
              {item.desc}
              <div className="mt-3 text-xs text-white/50">
                Demo content. Keyin backend + real API bilan avtomatik yangilanadi.
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <PrimaryButton onClick={onClose}>OK</PrimaryButton>
              <GhostButton onClick={onClose}>Yopish</GhostButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function News() {
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);

  const tags = useMemo(() => ["All", ...Array.from(new Set(newsItems.map((x) => x.tag)))], []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return newsItems
      .filter((x) => (tag === "All" ? true : x.tag === tag))
      .filter((x) => (x.title + " " + x.desc).toLowerCase().includes(s))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [tag, q]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Glass className="lg:col-span-2 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-2xl font-bold">IT News 📰</div>
              <div className="mt-1 text-sm text-white/60">
                Trend + motivatsiya + yo‘nalish (frontend-only demo)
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

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <Chip key={t} active={tag === t} onClick={() => setTag(t)}>
                {t}
              </Chip>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {list.map((n) => (
              <div key={n.id} onClick={() => setOpen(n)} className="cursor-pointer">
                <Card className="p-5 relative overflow-hidden hover:shadow-[0_0_28px_rgba(168,85,247,.22)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold">{n.title}</div>
                        <div className="mt-2 text-xs text-white/65 line-clamp-3">
                          {n.desc}
                        </div>
                      </div>
                      <div className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 grid place-items-center">
                        <Newspaper className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="mt-4 text-xs text-white/60 flex flex-wrap gap-2 items-center">
                      <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">{n.tag}</span>
                      <span className="opacity-40">•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3 w-3" /> {n.minutes} min
                      </span>
                      <span className="opacity-40">•</span>
                      <span>{n.date}</span>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {list.length === 0 && (
            <div className="text-sm text-white/60 py-10 text-center">
              Hech narsa topilmadi 😅
            </div>
          )}
        </Glass>

        <Glass className="p-6">
          <div className="text-xl font-bold">Qanday foyda beradi?</div>
          <div className="mt-3 space-y-3 text-sm text-white/70 leading-relaxed">
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
              ✅ Trendni bilasan → yo‘nalishing aniq bo‘ladi
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
              ✅ Portfolio uchun g‘oyalar ko‘payadi
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/10 p-4">
              ✅ Motivatsiya tushsa ham “why” eslaysan
            </div>
          </div>
        </Glass>
      </div>

      <NewsModal open={!!open} onClose={() => setOpen(null)} item={open} />
    </>
  );
}
