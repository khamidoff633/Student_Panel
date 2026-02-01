import { useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  Code2,
  Languages,
  Sigma,
  Dna,
  Landmark,
  ExternalLink,
} from "lucide-react";
import { Glass, Card, NeonButton, Chip } from "../components/ui.jsx";

/* =========================
   VIDEO DATA (frontend-only)
========================= */
const VIDEO_CATEGORIES = [
  {
    id: "it",
    title: "IT / Programming",
    icon: Code2,
    color: "from-cyan-500/30 to-indigo-500/30",
    videos: [
      {
        title: "JavaScript Full Course",
        level: "Beginner",
        desc: "JavaScript asoslari, real misollar bilan.",
        url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
      },
      {
        title: "React JS Tutorial",
        level: "Intermediate",
        desc: "React, hooks, componentlar.",
        url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
      },
    ],
  },
  {
    id: "english",
    title: "English / IELTS",
    icon: Languages,
    color: "from-fuchsia-500/30 to-pink-500/30",
    videos: [
      {
        title: "IELTS Listening Practice",
        level: "Intermediate",
        desc: "Listening ko‘nikmasini oshirish.",
        url: "https://www.youtube.com/watch?v=1y8J9z8y1bE",
      },
      {
        title: "IELTS Speaking Tips",
        level: "Advanced",
        desc: "Speaking uchun real maslahatlar.",
        url: "https://www.youtube.com/watch?v=R3kKxg6J1hI",
      },
    ],
  },
  {
    id: "math",
    title: "Mathematics",
    icon: Sigma,
    color: "from-amber-400/30 to-orange-500/30",
    videos: [
      {
        title: "Algebra Basics",
        level: "Beginner",
        desc: "Algebra asoslari.",
        url: "https://www.youtube.com/watch?v=ZK3O402wf1c",
      },
    ],
  },
  {
    id: "biology",
    title: "Biology",
    icon: Dna,
    color: "from-emerald-400/30 to-teal-500/30",
    videos: [
      {
        title: "Human Biology",
        level: "Beginner",
        desc: "Inson tanasi va tizimlari.",
        url: "https://www.youtube.com/watch?v=9R9VwJH4FZ0",
      },
    ],
  },
  {
    id: "history",
    title: "History",
    icon: Landmark,
    color: "from-violet-400/30 to-indigo-600/30",
    videos: [
      {
        title: "World History Overview",
        level: "Beginner",
        desc: "Jahon tarixi qisqacha.",
        url: "https://www.youtube.com/watch?v=HnZ7yM1bPzA",
      },
    ],
  },
];

export default function Videos() {
  const [active, setActive] = useState("it");

  const current = VIDEO_CATEGORIES.find((c) => c.id === active);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <Glass className="p-6">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-white/10 border border-white/10 grid place-items-center neon-hover">
            <Video className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">Video Darsliklar 🎥</div>
            <div className="text-sm text-white/60">
              Eng foydali YouTube darslar — fanlar bo‘yicha
            </div>
          </div>
        </div>
      </Glass>

      {/* CATEGORY TABS */}
      <div className="flex flex-wrap gap-2">
        {VIDEO_CATEGORIES.map((c) => (
          <Chip
            key={c.id}
            active={active === c.id}
            onClick={() => setActive(c.id)}
          >
            <div className="flex items-center gap-1">
              <c.icon className="h-3 w-3" />
              {c.title}
            </div>
          </Chip>
        ))}
      </div>

      {/* VIDEOS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {current.videos.map((v, i) => (
          <Card key={i} className="p-5 relative overflow-hidden">
            {/* gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${current.color}`}
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold">{v.title}</div>
                <Chip active>{v.level}</Chip>
              </div>

              <div className="mt-2 text-sm text-white/70">
                {v.desc}
              </div>

              <div className="mt-4">
                <NeonButton
                  onClick={() => window.open(v.url, "_blank")}
                  className="w-full"
                >
                  Open YouTube
                  <ExternalLink className="h-4 w-4" />
                </NeonButton>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
