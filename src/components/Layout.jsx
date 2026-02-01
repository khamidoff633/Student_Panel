import { useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  const ref = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="app-root" ref={ref}>
      {/* fixed premium background */}
      <div className="bg-wrap" aria-hidden="true">
        <div className="bg-base" />
        <div className="bg-nebula" />
        <div className="bg-stars bg-stars-1" />
        <div className="bg-stars bg-stars-2" />
        <div className="bg-moon" />
        <div className="cursor-glow" />
        <div className="shooting s1" />
        <div className="shooting s2" />
        <div className="shooting s3" />
        <div className="bg-shine" />
        <div className="bg-vignette" />
      </div>

      {/* page content */}
      <div className="relative z-10 min-h-screen text-white">
        <div className="sticky top-0 z-50 pt-4">
          <div className="mx-auto max-w-7xl px-4">
            <Navbar />
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-4 pt-6 pb-10">
          <Outlet />
        </main>

        <div className="mx-auto max-w-7xl px-4 pb-10">
          <footer className="mt-4">
            <div className="rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl p-6 shadow-[0_16px_50px_rgba(0,0,0,.45)]">
              <div className="text-lg font-semibold">Bu sayt nima uchun kerak? ✨</div>
              <div className="mt-2 text-sm text-white/70 leading-relaxed">
                Premium Student Panel — o‘qishni tartibga solish uchun: vazifalarni rejalashtirasan,
                progressni kuzatasan, fan bo‘yicha yo‘l xaritalarini olasan va motivatsiyani yo‘qotmaysan.
              </div>
              <div className="mt-3 text-xs text-white/50">
                Frontend-only demo • Keyin backend qo‘shiladi • Bahriddin
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
