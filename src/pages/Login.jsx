import { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  LogIn,
  Sparkles,
  Eye,
  EyeOff,
  HelpCircle,
  X,
  Loader2,
} from "lucide-react";
import { Glass, PrimaryButton, GhostButton } from "../components/ui.jsx";
import { loginFake, getRemembered } from "../utils/auth.js";

export default function Login() {
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);

  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  useEffect(() => {
    const r = getRemembered();
    if (r) {
      setEmail(r.email || "");
      setPassword(r.password || "");
      setRemember(true);
    }
  }, []);

  function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    // small delay for "premium" feeling
    setTimeout(() => {
      const res = loginFake({ email, password, remember });
      setLoading(false);

      if (!res.ok) return setErr(res.message);
      nav(from, { replace: true });
    }, 450);
  }

  return (
    <div className="min-h-screen bg-[#060816] text-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(1100px_650px_at_15%_10%,rgba(147,51,234,.40),transparent_60%),radial-gradient(950px_650px_at_85%_15%,rgba(59,130,246,.30),transparent_60%),radial-gradient(900px_650px_at_50%_92%,rgba(251,191,36,.15),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/0 to-black/45" />

      <div className="relative min-h-screen grid place-items-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <Glass className="p-7">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="text-2xl font-bold">Login</div>
                <div className="mt-2 text-sm text-white/60">
                  Premium kirish • keyin backend ulaymiz ✅
                </div>
              </div>

              <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/10 grid place-items-center">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            {/* Form */}
            <form onSubmit={submit} className="mt-6 space-y-3">
              {/* Email */}
              <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-2">
                <Mail className="h-4 w-4 text-white/60" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/40"
                  placeholder="Email"
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-2">
                <Lock className="h-4 w-4 text-white/60" />
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/40"
                  placeholder="Password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="text-white/60 hover:text-white"
                  aria-label="Show password"
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Remember + forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-white/80">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(email || "");
                    setForgotOpen(true);
                  }}
                  className="text-white/60 hover:text-white flex items-center gap-1"
                >
                  <HelpCircle size={14} />
                  Forgot?
                </button>
              </div>

              {err && (
                <div className="text-sm text-red-200 bg-red-500/10 border border-red-400/20 rounded-2xl p-3">
                  {err}
                </div>
              )}

              {/* Buttons */}
              <PrimaryButton className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Tekshirilmoqda...
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" />
                    Kirish
                  </>
                )}
              </PrimaryButton>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <GhostButton
                  type="button"
                  className="w-full"
                  onClick={() => {
                    setEmail("bahriddin@test.com");
                    setPassword("1234");
                    setErr("");
                  }}
                >
                  Demo
                </GhostButton>

                <GhostButton
                  type="button"
                  className="w-full"
                  onClick={() => {
                    setEmail("");
                    setPassword("");
                    setErr("");
                    setRemember(false);
                  }}
                >
                  Tozalash
                </GhostButton>
              </div>

              <div className="text-sm text-white/60 mt-2">
                Account yo‘qmi?{" "}
                <Link
                  to="/register"
                  className="underline underline-offset-4 hover:text-white"
                >
                  Register
                </Link>
              </div>

              <div className="mt-2 text-xs text-white/45">
                Qoidasi: email ichida <b>@</b> bo‘lsin, parol kamida <b>4</b> belgi.
              </div>
            </form>
          </Glass>

          <div className="mt-4 text-center text-xs text-white/40">
            Bahriddin • Premium Login ✨
          </div>
        </motion.div>
      </div>

      {/* Forgot Modal */}
      <AnimatePresence>
        {forgotOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm grid place-items-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_18px_60px_rgba(0,0,0,.55)] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold">Forgot password</div>
                  <div className="mt-1 text-sm text-white/60">
                    Bu hozir UI-only. Backend qo‘shilganda email yuboramiz ✅
                  </div>
                </div>

                <button
                  onClick={() => setForgotOpen(false)}
                  className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/15 grid place-items-center transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-2">
                <Mail className="h-4 w-4 text-white/60" />
                <input
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/40"
                  placeholder="Email"
                />
              </div>

              <div className="mt-4 flex gap-3">
                <PrimaryButton
                  className="w-full"
                  type="button"
                  onClick={() => {
                    setForgotOpen(false);
                    alert("✅ Demo: so‘rov qabul qilindi (backend keyin)!");
                  }}
                >
                  Yuborish
                </PrimaryButton>

                <GhostButton
                  className="w-full"
                  type="button"
                  onClick={() => setForgotOpen(false)}
                >
                  Bekor
                </GhostButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
