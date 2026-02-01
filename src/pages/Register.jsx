import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, Sparkles } from "lucide-react";
import { Glass, PrimaryButton, GhostButton } from "../components/ui.jsx";
import { registerFake } from "../utils/auth.js";

export default function Register() {
  const nav = useNavigate();
  const [name, setName] = useState("Bahriddin");
  const [email, setEmail] = useState("bahriddin@test.com");
  const [password, setPassword] = useState("1234");
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();
    setErr("");
    const res = registerFake({ name, email, password });
    if (!res.ok) return setErr(res.message);
    nav("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#060816] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(1100px_650px_at_15%_10%,rgba(147,51,234,.40),transparent_60%),radial-gradient(950px_650px_at_85%_15%,rgba(59,130,246,.30),transparent_60%),radial-gradient(900px_650px_at_50%_92%,rgba(251,191,36,.15),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/0 to-black/45" />

      <div className="relative min-h-screen grid place-items-center px-4">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-md">
          <Glass className="p-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-2xl font-bold">Register</div>
                <div className="mt-2 text-sm text-white/60">Frontend-only demo ✅</div>
              </div>
              <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/10 grid place-items-center">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-3">
              <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-2">
                <User className="h-4 w-4 text-white/60" />
                <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-transparent outline-none text-sm text-white" placeholder="Ism" />
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-2">
                <Mail className="h-4 w-4 text-white/60" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent outline-none text-sm text-white" placeholder="Email" />
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-3 flex items-center gap-2">
                <Lock className="h-4 w-4 text-white/60" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent outline-none text-sm text-white" placeholder="Password" />
              </div>

              {err && (
                <div className="text-sm text-red-200 bg-red-500/10 border border-red-400/20 rounded-2xl p-3">
                  {err}
                </div>
              )}

              <PrimaryButton className="w-full">Ro‘yxatdan o‘tish</PrimaryButton>
              <GhostButton type="button" className="w-full" onClick={() => { setName("Bahriddin"); setEmail("bahriddin@test.com"); setPassword("1234"); setErr(""); }}>
                Demo
              </GhostButton>

              <div className="text-sm text-white/60 mt-2">
                Account bormi?{" "}
                <Link to="/login" className="underline underline-offset-4 hover:text-white">
                  Login
                </Link>
              </div>
            </form>
          </Glass>
        </motion.div>
      </div>
    </div>
  );
}
