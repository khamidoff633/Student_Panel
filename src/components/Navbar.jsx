import { useMemo, useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  GraduationCap,
  LayoutDashboard,
  ListTodo,
  BarChart3,
  Target,
  User,
  Bell,
  LogOut,
  Menu,
  X,
  Newspaper,
  Video,
  ShoppingBag,
} from "lucide-react";
import { Glass } from "./ui.jsx";
import { getUser, logout } from "../utils/auth.js";

/* === NAV GROUPS === */
const mainLinks = [
  { to: "/", label: "Dashboard", Icon: LayoutDashboard },
  { to: "/tasks", label: "Vazifalar", Icon: ListTodo },
  { to: "/stats", label: "Statistika", Icon: BarChart3 },
  { to: "/goals", label: "Goals", Icon: Target },
];

const resourceLinks = [
  { to: "/videos", label: "Video Darslar", Icon: Video },
  { to: "/news", label: "IT News", Icon: Newspaper },
  { to: "/shop", label: "XP Shop", Icon: ShoppingBag },
];

const linkBase = clsx(
  "relative overflow-hidden",
  "group inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition select-none",
  "bg-white/8 border-white/10 text-white/75 hover:text-white hover:bg-white/12 neon-hover",
  "whitespace-nowrap shrink-0 min-h-[40px]"
);

const linkActive = clsx(
  "bg-white/16 border-white/20 text-white",
  "shadow-[0_10px_30px_rgba(0,0,0,.45)]"
);

function NavItem({ to, label, Icon }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
      <NavLink
        to={to}
        className={({ isActive }) => clsx(linkBase, isActive && linkActive)}
      >
        <Icon className="h-4 w-4 opacity-90" />
        <span className="text-sm">{label}</span>

        {/* underline glow */}
        <span className="pointer-events-none absolute bottom-0 left-3 right-3 h-[2px] opacity-0 group-hover:opacity-90 transition bg-gradient-to-r from-fuchsia-500/0 via-fuchsia-400/80 to-indigo-500/0" />
      </NavLink>
    </motion.div>
  );
}

export default function Navbar() {
  const nav = useNavigate();
  const loc = useLocation();
  const user = getUser();
  const [open, setOpen] = useState(false);

  // ✅ MUHIM: scroll container ref
  const scrollerRef = useRef(null);

  const userName = useMemo(() => user?.name || "User", [user]);

  useEffect(() => {
    setOpen(false);

    // ✅ route o‘zgarsa, nav scroll chapga qaytsin (Dashboard ko‘rinsin)
    // requestAnimationFrame — layout tayyor bo‘lgandan keyin ishlaydi
    requestAnimationFrame(() => {
      if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
    });
  }, [loc.pathname]);

  return (
    <div className="relative">
      <Glass className="px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
        {/* LEFT LOGO */}
        <button
          onClick={() => nav("/")}
          className="flex items-center gap-3 shrink-0"
          title="Home"
        >
          <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/10 grid place-items-center neon-hover">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-semibold">Premium Student Panel</div>
            <div className="text-xs text-white/60">Study • Learn • Grow</div>
          </div>
        </button>

        {/* CENTER DESKTOP (scrollable) */}
        <div
          ref={scrollerRef}
          className="hidden xl:flex items-center gap-2 flex-1 min-w-0 justify-start overflow-x-auto no-scrollbar py-2 px-2"
        >
          {mainLinks.map((x) => (
            <NavItem key={x.to} {...x} />
          ))}
          <div className="mx-1 h-6 w-px bg-white/10 shrink-0" />
          {resourceLinks.map((x) => (
            <NavItem key={x.to} {...x} />
          ))}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 grid place-items-center neon-hover"
            title="Notifications"
            onClick={() => alert("🔔 Notifications (frontend-only demo)")}
          >
            <Bell className="h-4 w-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="hidden sm:inline-flex px-4 py-2 rounded-xl border border-white/10 bg-gradient-to-r from-fuchsia-500/40 to-indigo-500/40 neon-hover min-h-[40px] whitespace-nowrap"
            onClick={() => nav("/profile")}
            title="Profile"
          >
            {userName}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              logout();
              nav("/login", { replace: true });
            }}
            className="h-10 w-10 rounded-xl bg-red-500/15 border border-red-400/20 hover:bg-red-500/25 grid place-items-center"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </motion.button>

          {/* MOBILE */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            className="xl:hidden h-10 w-10 rounded-xl bg-white/10 border border-white/10 neon-hover grid place-items-center"
            onClick={() => setOpen((v) => !v)}
            title="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </Glass>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="xl:hidden mt-3"
          >
            <Glass className="p-4 grid gap-2">
              {[...mainLinks, ...resourceLinks, { to: "/profile", label: "Profil", Icon: User }].map(
                ({ to, label, Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      clsx(
                        "flex items-center gap-2 px-4 py-3 rounded-xl border neon-hover whitespace-nowrap",
                        isActive
                          ? "bg-white/16 border-white/20 text-white"
                          : "bg-white/8 border-white/10 text-white/75 hover:bg-white/12 hover:text-white"
                      )
                    }
                    onClick={() => setOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{label}</span>
                  </NavLink>
                )
              )}
            </Glass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
