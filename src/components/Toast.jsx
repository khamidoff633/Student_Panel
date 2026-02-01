import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 2800);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          className="fixed bottom-5 right-5 z-[999] max-w-sm rounded-2xl border border-white/10 bg-white/10 backdrop-blur-2xl p-4 shadow-[0_18px_60px_rgba(0,0,0,.55)]"
        >
          <div className="text-sm font-semibold">{toast.title}</div>
          <div className="text-xs text-white/70 mt-1">{toast.text}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
