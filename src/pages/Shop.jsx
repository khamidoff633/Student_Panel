import { useMemo, useState } from "react";
import { ShoppingBag, Check, Lock, Sparkles } from "lucide-react";
import { Glass, Card, PrimaryButton, GhostButton, Chip } from "../components/ui.jsx";
import { getXP, addXP, spendXP, getInventory, buyItem } from "../store/appStore.js";

function svgThumb({ title = "Item", a = "#a855f7", b = "#3b82f6", c = "#fbbf24" } = {}) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="520">
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stop-color="${a}" stop-opacity="0.55"/>
        <stop offset="0.55" stop-color="${b}" stop-opacity="0.35"/>
        <stop offset="1" stop-color="${c}" stop-opacity="0.18"/>
      </linearGradient>
      <radialGradient id="r" cx="30%" cy="30%" r="80%">
        <stop offset="0" stop-color="#fff" stop-opacity="0.20"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur">
        <feGaussianBlur stdDeviation="18"/>
      </filter>
    </defs>
    <rect width="100%" height="100%" fill="#0b1026"/>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="180" cy="110" r="120" fill="url(#r)" filter="url(#blur)"/>
    <circle cx="760" cy="120" r="140" fill="url(#r)" filter="url(#blur)"/>
    <circle cx="540" cy="430" r="180" fill="url(#r)" filter="url(#blur)"/>
    <g opacity="0.22">
      <path d="M40 420 C 260 360, 320 500, 520 430 S 820 380, 880 460" stroke="#fff" stroke-width="3" fill="none"/>
      <path d="M60 80 C 220 30, 300 160, 460 95 S 720 40, 860 120" stroke="#fff" stroke-width="2" fill="none"/>
    </g>
    <g opacity="0.12">
      ${Array.from({length: 110}).map((_,i)=>`<circle cx="${(i*73)%900}" cy="${(i*41)%520}" r="1.2" fill="#fff"/>`).join("")}
    </g>
    <text x="56" y="92" font-size="44" font-family="Inter, ui-sans-serif" fill="#fff" font-weight="700">${title}</text>
    <text x="58" y="132" font-size="18" font-family="Inter, ui-sans-serif" fill="#ffffff" opacity="0.75">XP Shop • premium item</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const SHOP_ITEMS = [
  {
    id: "theme_aurora",
    title: "Aurora Theme Pack",
    desc: "Navbar + cards uchun kuchli aurora glow preset.",
    price: 220,
    tag: "Theme",
    img: svgThumb({ title: "Aurora Theme", a:"#a855f7", b:"#3b82f6", c:"#fbbf24" }),
  },
  {
    id: "icon_pack_pro",
    title: "Pro Icon Pack",
    desc: "Fan kartalari uchun chiroyli ikon set (demo).",
    price: 160,
    tag: "Assets",
    img: svgThumb({ title: "Icon Pack", a:"#22c55e", b:"#3b82f6", c:"#a855f7" }),
  },
  {
    id: "badge_elite",
    title: "Elite Badge",
    desc: "Profilga maxsus 'Elite Student' badge.",
    price: 140,
    tag: "Badge",
    img: svgThumb({ title: "Elite Badge", a:"#fbbf24", b:"#a855f7", c:"#3b82f6" }),
  },
  {
    id: "pomodoro_skin",
    title: "Pomodoro Skin",
    desc: "Pomodoro oynasi uchun premium skin.",
    price: 120,
    tag: "Feature",
    img: svgThumb({ title: "Pomodoro Skin", a:"#3b82f6", b:"#06b6d4", c:"#a855f7" }),
  },
  {
    id: "study_wallpaper_1",
    title: "Study Wallpaper — Nebula",
    desc: "Desktop wallpaper (demo) – fokus vibe.",
    price: 90,
    tag: "Wallpaper",
    img: svgThumb({ title: "Nebula", a:"#a855f7", b:"#0ea5e9", c:"#22c55e" }),
  },
  {
    id: "study_wallpaper_2",
    title: "Study Wallpaper — Night City",
    desc: "Dark neon city wallpaper (demo).",
    price: 90,
    tag: "Wallpaper",
    img: svgThumb({ title: "Night City", a:"#3b82f6", b:"#a855f7", c:"#f97316" }),
  },
  {
    id: "sound_pack",
    title: "Focus Sound Pack",
    desc: "Task done / timer / notify (demo).",
    price: 110,
    tag: "Sound",
    img: svgThumb({ title: "Sound Pack", a:"#f43f5e", b:"#a855f7", c:"#3b82f6" }),
  },
  {
    id: "streak_boost",
    title: "Streak Boost (1x)",
    desc: "1 marta streak sinishi oldini oladi (demo).",
    price: 180,
    tag: "Power-up",
    img: svgThumb({ title: "Streak Boost", a:"#fbbf24", b:"#ef4444", c:"#a855f7" }),
  },
];

export default function Shop() {
  const [tab, setTab] = useState("All"); // All | Theme | Assets | Badge | Feature | Wallpaper | Sound | Power-up
  const [tick, setTick] = useState(0); // re-render
  const xp = getXP();
  const inv = getInventory();

  const items = useMemo(() => {
    const arr = SHOP_ITEMS;
    if (tab === "All") return arr;
    return arr.filter((x) => x.tag === tab);
  }, [tab]);

  function owned(id) {
    return inv.includes(id);
  }

  function handleBuy(item) {
    const res = buyItem(item); // { ok, message }
    setTick((x) => x + 1);
    if (!res.ok) alert(res.message);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Glass className="p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-2xl font-bold flex items-center gap-2">
              <ShoppingBag className="h-6 w-6" />
              XP Shop
            </div>
            <div className="mt-2 text-sm text-white/65">
              XP yig‘ib, premium itemlarni ochasan. Hozircha demo — keyin backend bilan real bo‘ladi ✨
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/10 px-5 py-3">
            <div className="text-xs text-white/60">Sening XP</div>
            <div className="text-2xl font-extrabold">{xp} XP</div>
            <div className="mt-2 flex gap-2">
              <GhostButton
                className="px-3 py-2 text-sm"
                onClick={() => { addXP(50); setTick(x=>x+1); }}
              >
                +50 XP (demo)
              </GhostButton>
              <GhostButton
                className="px-3 py-2 text-sm"
                onClick={() => { addXP(200); setTick(x=>x+1); }}
              >
                +200 XP
              </GhostButton>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {["All","Theme","Assets","Badge","Feature","Wallpaper","Sound","Power-up"].map((x) => (
            <Chip key={x} active={tab === x} onClick={() => setTab(x)}>
              {x}
            </Chip>
          ))}
        </div>
      </Glass>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item) => {
          const isOwned = owned(item.id);
          const canBuy = xp >= item.price;

          return (
            <Card key={item.id} className="overflow-hidden">
              {/* Image */}
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-44 w-full object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                <div className="absolute left-4 bottom-3 text-xs px-3 py-1 rounded-full bg-black/35 border border-white/15">
                  {item.tag}
                </div>

                {isOwned && (
                  <div className="absolute right-4 top-3 text-xs px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/25 flex items-center gap-1">
                    <Check className="h-4 w-4" /> Owned
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-lg font-semibold truncate">{item.title}</div>
                    <div className="mt-1 text-sm text-white/65">{item.desc}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-white/55">Narx</div>
                    <div className="text-lg font-extrabold">{item.price} XP</div>
                  </div>
                </div>

                <div className="mt-4 flex gap-3">
                  {isOwned ? (
                    <GhostButton className="w-full" onClick={() => alert("✅ Bu item allaqachon sende (demo).")}>
                      Ishlatish (demo)
                    </GhostButton>
                  ) : (
                    <PrimaryButton
                      className="w-full"
                      onClick={() => handleBuy(item)}
                      disabled={!canBuy}
                      style={!canBuy ? { opacity: 0.55 } : undefined}
                    >
                      {canBuy ? (
                        <>
                          <Sparkles className="h-4 w-4" /> Sotib olish
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" /> Yetarli XP yo‘q
                        </>
                      )}
                    </PrimaryButton>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Inventory */}
      <Glass className="p-6">
        <div className="text-xl font-semibold">Inventar 🎒</div>
        <div className="mt-2 text-sm text-white/65">
          Sotib olgan narsalaring shu yerda turadi (LocalStorage).
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {inv.length === 0 ? (
            <div className="text-sm text-white/60">Hali hech narsa sotib olmading 🙂</div>
          ) : (
            inv.map((id) => (
              <span
                key={id}
                className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10"
              >
                {id}
              </span>
            ))
          )}
        </div>

        <div className="mt-4">
          <GhostButton
            onClick={() => {
              // demo reset
              spendXP(getXP()); // 0
              localStorage.removeItem("premium_shop_inventory_v1");
              setTick((x) => x + 1);
              alert("Reset ✅");
            }}
          >
            Reset shop (demo)
          </GhostButton>
        </div>
      </Glass>
    </div>
  );
}
