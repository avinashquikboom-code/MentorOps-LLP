"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, Mail, ArrowLeft } from "lucide-react";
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

  return (
    <div className="min-h-[100dvh] flex flex-col justify-center bg-[#001c2e] bg-engineering-grid px-4 py-10 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#00D5E5]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#00D5E5]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo variant="light" priority />
        </div>

        <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl shadow-black/30 border border-slate-200/80">
          <div className="text-center mb-6">
            <span className="inline-block rounded-full bg-[#00D5E5]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#008fa0]">
              CMS &amp; Operations Portal
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#002B45]">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage website content, projects, media, SEO, and leads.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
              >
                Email Address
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
                  className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-3 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#002B45] mb-1.5"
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
                  className="w-full rounded-xl border border-slate-200 pl-10 pr-11 py-3 text-base sm:text-sm text-[#002B45] focus:outline-none focus:ring-2 focus:ring-[#00D5E5]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((prev) => !prev)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#002B45]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#002B45] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#002B45]/20 hover:bg-[#0a3d5c] disabled:opacity-70 transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Admin Panel</span>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-[#f4f7f9] border border-slate-200/80 p-3.5 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-[#002B45]">Demo Seeded Accounts:</p>
            <p>
              <span className="font-semibold">Admin:</span> admin@mentorops.in /{" "}
              <code className="text-[#008fa0]">Admin@123</code>
            </p>
            <p>
              <span className="font-semibold">Editor:</span> editor@mentorops.in /{" "}
              <code className="text-[#008fa0]">Editor@123</code>
            </p>
          </div>

          <div className="mt-5 text-center">
            <a
              href={process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#002B45] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to MentorOps Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
