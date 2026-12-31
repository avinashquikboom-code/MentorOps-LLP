"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { apiFetch, saveAuthSession, type StoredAdminUser } from "@/lib/api";

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: StoredAdminUser;
}

export function AdminLoginView() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@mentorops.in");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch<LoginResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      saveAuthSession(data.accessToken, data.refreshToken, data.user);
      router.replace("/admin/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (role: "ADMIN" | "EDITOR") => {
    if (role === "ADMIN") {
      setEmail("admin@mentorops.in");
      setPassword("Admin@123");
    } else {
      setEmail("editor@mentorops.in");
      setPassword("Editor@123");
    }
    setError("");
  };

  return (
    <div className="min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left Brand Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative flex-col justify-between bg-[#001829] text-white p-12 overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-55 pointer-events-none" />
        <div
          className="absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-[#00D5E5]/20 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-[#0a4a6e]/50 blur-[100px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Logo variant="light" priority />
        </div>

        <div className="relative z-10 max-w-xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D5E5]/35 bg-[#00D5E5]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#00D5E5]">
            <Sparkles className="h-3.5 w-3.5" />
            Enterprise CMS &amp; Lead Command Center
          </span>
          <h1 className="text-4xl xl:text-[46px] font-extrabold tracking-tight leading-[1.12]">
            Control Every Detail of Your{" "}
            <span className="text-[#00D5E5]">Digital Plant.</span>
          </h1>
          <p className="text-base text-slate-300/95 leading-relaxed">
            Dynamically manage hero messaging, services, industrial projects,
            media assets, SEO metadata, enquiries, and consultation pipelines
            backed by PostgreSQL.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <BarChart3 className="h-5 w-5 text-[#00D5E5]" />
              <p className="mt-3 text-sm font-bold text-white">Live Analytics</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Real-time enquiries &amp; status pipeline charts
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <ShieldCheck className="h-5 w-5 text-[#00D5E5]" />
              <p className="mt-3 text-sm font-bold text-white">RBAC &amp; Audit</p>
              <p className="mt-0.5 text-xs text-slate-400">
                JWT tokens, Admin/Editor roles &amp; activity logs
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-5">
          <span>© 2026 MentorOps LLP · Vadodara, Gujarat</span>
          <span>API Connected · PostgreSQL</span>
        </div>
      </div>

      {/* Right Sign-In Panel */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12 bg-[#f4f7fa]">
        <div className="mx-auto w-full max-w-[420px]">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo variant="dark" priority />
          </div>

          <div className="rounded-3xl bg-white p-7 sm:p-9 shadow-[0_20px_50px_-15px_rgba(0,43,69,0.12)] border border-slate-200/80">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#00a9b8]">
                Admin Portal
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#002B45]">
                Welcome back
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Sign in with your administrator or editor credentials.
              </p>
            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@mentorops.in"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-3 text-base sm:text-sm text-[#002B45] focus:bg-white focus:border-[#00D5E5] focus:outline-none focus:ring-4 focus:ring-[#00D5E5]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="admin-password"
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-11 py-3 text-base sm:text-sm text-[#002B45] focus:bg-white focus:border-[#00D5E5] focus:outline-none focus:ring-4 focus:ring-[#00D5E5]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((prev) => !prev)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#002B45] cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#002B45] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#002B45]/20 hover:bg-[#0a3d5c] disabled:opacity-70 transition-all cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="h-4 w-4 text-[#00D5E5]" />
                  </>
                )}
              </button>
            </form>

            {/* Quick-Fill Demo Chips */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Quick Fill Demo Access
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => quickFill("ADMIN")}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left hover:border-[#00D5E5] hover:bg-[#00D5E5]/8 transition-colors cursor-pointer"
                >
                  <span className="block text-xs font-bold text-[#002B45]">
                    Admin Role
                  </span>
                  <span className="block text-[10px] text-slate-500 truncate">
                    admin@mentorops.in
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => quickFill("EDITOR")}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left hover:border-[#00D5E5] hover:bg-[#00D5E5]/8 transition-colors cursor-pointer"
                >
                  <span className="block text-xs font-bold text-[#002B45]">
                    Editor Role
                  </span>
                  <span className="block text-[10px] text-slate-500 truncate">
                    editor@mentorops.in
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href={process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#002B45] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Public Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
