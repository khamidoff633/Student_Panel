import { motion } from "framer-motion";
import clsx from "clsx";

export function Container({ className = "", children }) {
  return <div className={clsx("mx-auto max-w-7xl px-4", className)}>{children}</div>;
}

export function Glass({ className = "", children }) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-3xl border border-white/10 backdrop-blur-2xl",
        // richer glass background
        "bg-white/10 bg-gradient-to-br from-white/12 via-white/8 to-white/6",
        // premium outline + depth
        "shadow-[0_0_0_1px_rgba(255,255,255,.08),0_18px_60px_rgba(0,0,0,.55)]",
        className
      )}
    >
      {/* top shine */}
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(800px_240px_at_10%_10%,rgba(255,255,255,.16),transparent_60%)]" />
      {children}
    </div>
  );
}

export function Card({ className = "", children }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.012 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={clsx(
        "relative overflow-hidden rounded-2xl border border-white/10 backdrop-blur-2xl",
        "bg-white/10 bg-gradient-to-br from-white/10 via-white/7 to-white/5",
        "shadow-[0_16px_40px_rgba(0,0,0,.45)]",
        "hover:shadow-[0_0_0_1px_rgba(255,255,255,.10),0_18px_60px_rgba(0,0,0,.55),0_0_26px_rgba(168,85,247,.15)]",
        className
      )}
    >
      {/* subtle shimmer */}
      <div className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(700px_220px_at_10%_10%,rgba(255,255,255,.14),transparent_55%)]" />
      {children}
    </motion.div>
  );
}

export function PrimaryButton({ className = "", children, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.06, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-medium",
        "bg-gradient-to-r from-fuchsia-500/75 to-indigo-500/75 hover:from-fuchsia-500 hover:to-indigo-500",
        "border border-white/10 transition",
        "shadow-[0_12px_30px_rgba(168,85,247,.18)] hover:shadow-[0_0_24px_rgba(168,85,247,.28)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function GhostButton({ className = "", children, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-medium",
        "bg-white/10 hover:bg-white/15 border border-white/10 transition",
        "hover:shadow-[0_0_0_1px_rgba(255,255,255,.12)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function Chip({ active, className = "", children, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "text-xs px-3 py-1 rounded-full border transition",
        active
          ? "bg-white/18 border-white/25 text-white shadow-[0_0_20px_rgba(168,85,247,.12)]"
          : "bg-white/8 border-white/10 text-white/70 hover:bg-white/12 hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function NeonButton({ className = "", children, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.07, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "neon-hover relative overflow-hidden rounded-2xl px-5 py-3 font-medium border",
        "bg-white/8 border-white/10 text-white/85 transition",
        "shadow-[0_0_0_1px_rgba(255,255,255,.06)]",
        // STRONGER glow always on hover
        "hover:border-white/20 hover:bg-white/10",
        className
      )}
      {...props}
    >
      {/* neon pulse */}
      <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition duration-200
        bg-[radial-gradient(560px_180px_at_50%_120%,rgba(168,85,247,.75),transparent_60%)]" />

      {/* edge shine sweep */}
      <span className="pointer-events-none absolute -inset-[2px] opacity-0 hover:opacity-100 transition duration-200
        bg-[linear-gradient(90deg,rgba(168,85,247,.0),rgba(168,85,247,.55),rgba(59,130,246,.45),rgba(168,85,247,.0))]" />

      <span className="relative">{children}</span>
    </motion.button>
  );
}
