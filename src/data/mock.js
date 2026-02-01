export const user = { name: "Bahriddin", role: "Student", streak: 7 };

export const subjects = [
  { id: "math", name: "Matematika", done: 3, total: 5, tone: "from-cyan-500/25 to-blue-500/10" },
  { id: "eng", name: "Ingliz tili", done: 2, total: 4, tone: "from-fuchsia-500/25 to-indigo-500/10" },
  { id: "bio", name: "Biologiya", done: 1, total: 3, tone: "from-emerald-500/25 to-teal-500/10" },
  { id: "his", name: "Tarix", done: 1, total: 2, tone: "from-amber-400/25 to-orange-500/10" },
];

export const initialTasks = [
  { id: "t1", subject: "Matematika", title: "Masalalar: 20 ta", time: "Bugun 18:00", done: false, priority: "High", desc: "20 ta misol. 5 tasi qiyin." },
  { id: "t2", subject: "Ingliz tili", title: "Unit 6 mashqlar", time: "Bugun 20:30", done: true, priority: "Medium", desc: "Grammar + vocabulary." },
  { id: "t3", subject: "Biologiya", title: "Lab: o‘simlik to‘qimasi", time: "Ertaga 15:00", done: false, priority: "Low", desc: "Rasm + izoh." },
  { id: "t4", subject: "Tarix", title: "Amir Temur referat", time: "Ertaga 19:00", done: false, priority: "High", desc: "Kirish–asosiy qism–xulosa." },
];

export const weekly = [
  { d: "Du", v: 25 }, { d: "Se", v: 45 }, { d: "Ch", v: 30 }, { d: "Pa", v: 62 },
  { d: "Ju", v: 55 }, { d: "Sh", v: 70 }, { d: "Ya", v: 35 },
];
// =========================
// VIDEO / NEWS / SHOP (premium demo data)
// =========================

export const videoLibrary = [
  {
    subjectId: "it",
    subject: "IT",
    desc: "Frontend / Backend / Cyber — real skill uchun yo‘l.",
    tone: "from-sky-500/25 to-indigo-500/10",
    videos: [
      { id: "it1", title: "React fundamentals (Vite + Router)", channel: "CodeX IT Revolution", level: "Beginner", minutes: 85, url: "https://www.youtube.com/watch?v=Ke90Tje7VS0" },
      { id: "it2", title: "Node.js + Express REST API (CRUD)", channel: "Backend Uzbek", level: "Intermediate", minutes: 120, url: "https://www.youtube.com/watch?v=Oe421EPjeBE" },
      { id: "it3", title: "Cybersecurity basics (OWASP + Web)", channel: "Cyber School", level: "Beginner", minutes: 70, url: "https://www.youtube.com/watch?v=R2Y8q9Qm0VY" },
    ],
  },
  {
    subjectId: "eng",
    subject: "Ingliz tili",
    desc: "IELTS uchun 4 skill + sistemali roadmap.",
    tone: "from-fuchsia-500/25 to-indigo-500/10",
    videos: [
      { id: "en1", title: "IELTS Listening: shadowing technique", channel: "IELTS Zone", level: "Beginner", minutes: 35, url: "https://www.youtube.com/watch?v=3Q7Q2l8c6xY" },
      { id: "en2", title: "IELTS Reading: skimming & scanning", channel: "IELTS Zone", level: "Intermediate", minutes: 42, url: "https://www.youtube.com/watch?v=1z8Bqz9cQdQ" },
      { id: "en3", title: "IELTS Writing Task 2: structure", channel: "Writing Lab", level: "Intermediate", minutes: 55, url: "https://www.youtube.com/watch?v=7VfC7kq7w9c" },
    ],
  },
  {
    subjectId: "math",
    subject: "Matematika",
    desc: "Sertifikat + mantiq + masala yechish.",
    tone: "from-cyan-500/25 to-blue-500/10",
    videos: [
      { id: "m1", title: "Algebra: tenglamalar (practice)", channel: "Math Pro", level: "Beginner", minutes: 60, url: "https://www.youtube.com/watch?v=QwGJ9q8uQ9w" },
      { id: "m2", title: "Geometriya: uchburchaklar", channel: "Math Pro", level: "Intermediate", minutes: 75, url: "https://www.youtube.com/watch?v=H9Gq8cXqHfI" },
      { id: "m3", title: "Test strategiya: tez yechish", channel: "Math Pro", level: "Advanced", minutes: 45, url: "https://www.youtube.com/watch?v=9XqQZq1xwZ4" },
    ],
  },
  {
    subjectId: "bio",
    subject: "Biologiya",
    desc: "Tushuncha + diagram + test.",
    tone: "from-emerald-500/25 to-teal-500/10",
    videos: [
      { id: "b1", title: "O‘simlik to‘qimalari (lab)", channel: "Bio School", level: "Beginner", minutes: 40, url: "https://www.youtube.com/watch?v=GJ9w9k2vQyY" },
      { id: "b2", title: "Genetika: Mendel qonunlari", channel: "Bio School", level: "Intermediate", minutes: 55, url: "https://www.youtube.com/watch?v=7w9Vw3m9y6o" },
      { id: "b3", title: "Test yechish: xato daftar", channel: "Bio School", level: "Intermediate", minutes: 35, url: "https://www.youtube.com/watch?v=Vw2mQ9p0d1E" },
    ],
  },
  {
    subjectId: "his",
    subject: "Tarix",
    desc: "Timeline + sabab–oqibat + qaytarish.",
    tone: "from-amber-400/25 to-orange-500/10",
    videos: [
      { id: "h1", title: "Timeline tuzish (1 betda)", channel: "History Lab", level: "Beginner", minutes: 25, url: "https://www.youtube.com/watch?v=ZpQ2x2Z7n3A" },
      { id: "h2", title: "Amir Temur: qisqa konspekt", channel: "History Lab", level: "Intermediate", minutes: 48, url: "https://www.youtube.com/watch?v=4Qw2k9V9nGg" },
      { id: "h3", title: "Test strategiya: savol tahlili", channel: "History Lab", level: "Advanced", minutes: 50, url: "https://www.youtube.com/watch?v=8cQ2pQ9Zk2M" },
    ],
  },
];

export const newsItems = [
  { id: "n1", tag: "AI", date: "2026-01-31", title: "AI bozorida yangi trend: agentlar", desc: "Agentlar (autonomous workflows) — productivlikni keskin oshiryapti. Yondashuv: tool + memory + planning.", minutes: 3 },
  { id: "n2", tag: "Web", date: "2026-01-30", title: "Frontend: performance va UX muhimlashdi", desc: "Optimized UI, skeleton loading, lazy routes — katta loyiha darajasi shu joyda bilinadi.", minutes: 4 },
  { id: "n3", tag: "Mobile", date: "2026-01-29", title: "Mobile: offline-first yondashuv qaytdi", desc: "Cache + sync orqali internet bo‘lmasa ham app ishlaydi. Talab oshmoqda.", minutes: 3 },
  { id: "n4", tag: "Cyber", date: "2026-01-28", title: "Cyber: phishing endi ancha aqlli bo‘ldi", desc: "2FA, password manager, xavfsiz odatlar — “small habits = big safety”.", minutes: 5 },
  { id: "n5", tag: "Career", date: "2026-01-27", title: "Portfolio: real loyiha = real natija", desc: "CRUD + auth + clean UI + deploy — bular seni kuchli nomzod qiladi.", minutes: 4 },
];

// SHOP ITEMS (rarity + categories)
export const shopItems = [
  { id: "s1", name: "Neon Border Theme", icon: "✨", price: 300, rarity: "Common", category: "Theme", desc: "Kartalar atrofida neon effekt kuchayadi." },
  { id: "s2", name: "Galaxy Background Pack", icon: "🌌", price: 700, rarity: "Rare", category: "Theme", desc: "Orqa fon yanada boy, “nebula” kuchliroq." },
  { id: "s3", name: "Golden Badge", icon: "🏅", price: 500, rarity: "Rare", category: "Badge", desc: "Profilga oltin badge qo‘shadi." },
  { id: "s4", name: "Elite Student Title", icon: "👑", price: 1200, rarity: "Epic", category: "Title", desc: "Profil noming yonida Elite title chiqadi." },
  { id: "s5", name: "Focus Booster", icon: "⚡", price: 400, rarity: "Common", category: "Boost", desc: "Pomodoro tugaganda +bonus XP beradi." },
  { id: "s6", name: "Streak Protector", icon: "🛡️", price: 900, rarity: "Epic", category: "Boost", desc: "1 kun task qilmasang ham streak uzilmaydi (demo)."},
];
