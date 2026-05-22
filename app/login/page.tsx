"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stethoscope, Mail, Lock, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@premierdentalofnashville.com");
  const [password, setPassword] = useState("Admin@1234");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/admin"), 700);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden p-4"
      style={{ background: "oklch(0.13 0.03 250)", fontFamily: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif" }}>
      {/* Ambient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[480px] h-[480px] rounded-full opacity-30 blur-[120px]"
        style={{ background: "oklch(0.58 0.18 255)" }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[480px] h-[480px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "oklch(0.7 0.16 220)" }} />

      <div className="relative w-full max-w-md">
        {/* Back to site link */}
        <div className="text-center mb-6">
          <a href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">
            ← Back to Premier Dental
          </a>
        </div>

        <div className="rounded-3xl p-8 shadow-2xl"
          style={{ background: "rgba(23,23,35,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.07)" }}>
          {/* Logo */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg mb-4"
              style={{ background: "linear-gradient(135deg, oklch(0.58 0.18 255), oklch(0.7 0.16 220))" }}>
              <Stethoscope className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-[10px] tracking-[0.22em] uppercase mb-2" style={{ color: "oklch(0.6 0.04 245)" }}>
              Premier Dental
            </div>
            <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Syne', ui-sans-serif" }}>
              Admin Portal
            </h1>
            <p className="text-sm mt-2" style={{ color: "oklch(0.6 0.04 245)" }}>
              Sign in to manage consultations &amp; patients
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-[11px] uppercase tracking-wider block mb-1.5" style={{ color: "oklch(0.6 0.04 245)" }}>
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "oklch(0.5 0.04 245)" }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white outline-none transition"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[11px] uppercase tracking-wider block mb-1.5" style={{ color: "oklch(0.6 0.04 245)" }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "oklch(0.5 0.04 245)" }} />
                <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                  className="w-full pl-10 pr-10 py-3 rounded-xl text-sm text-white outline-none transition"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2" style={{ color: "oklch(0.5 0.04 245)" }}>
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer" style={{ color: "oklch(0.6 0.04 245)" }}>
                <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded accent-blue-500" />
                Remember me
              </label>
              <a href="#" className="hover:underline" style={{ color: "oklch(0.7 0.16 220)" }}>Forgot password?</a>
            </div>

            <button type="submit" disabled={loading}
              className="w-full mt-2 rounded-xl py-3 text-sm font-semibold text-white flex items-center justify-center gap-2 transition hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
              style={{ background: "linear-gradient(135deg, oklch(0.58 0.18 255), oklch(0.7 0.16 220))", boxShadow: "0 4px 24px oklch(0.58 0.18 255 / 0.35)" }}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-xs mt-6" style={{ color: "oklch(0.45 0.03 245)" }}>
            Demo credentials are pre-filled · No actual auth
          </p>
        </div>
      </div>
    </div>
  );
}
