"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function SignUpPage() {
  const { isRtl } = useLocale();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign up failed");
        return;
      }
      router.push("/ai-assistant");
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-border-warm bg-surface p-8 shadow-sm space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-forest-900">
            {isRtl ? "إنشاء حساب جديد" : "Create Account"}
          </h1>
          <p className="text-sm text-forest-800/70">
            {isRtl ? "ابدأ رحلتك مع ميزان AI" : "Start tracking with Mizan AI"}
          </p>
        </div>

        <a
          href="/api/auth/google"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-border-warm bg-cream-bg px-4 py-3 text-sm font-semibold text-forest-900 hover:bg-cream-subtle transition"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          {isRtl ? "المتابعة باستخدام Google" : "Continue with Google"}
        </a>

        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-border-warm" />
          <span className="bg-surface px-3 text-xs text-forest-800/60">
            {isRtl ? "أو" : "OR"}
          </span>
          <div className="w-full border-t border-border-warm" />
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-forest-800 mb-1">
              {isRtl ? "الاسم" : "Full Name"}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream-bg px-3.5 py-2.5 text-sm outline-none focus:border-forest-900"
              placeholder={isRtl ? "أنس عزام" : "Anas Azzam"}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-forest-800 mb-1">
              {isRtl ? "البريد الإلكتروني" : "Email"}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream-bg px-3.5 py-2.5 text-sm outline-none focus:border-forest-900"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-forest-800 mb-1">
              {isRtl ? "كلمة المرور (8 أحرف على الأقل)" : "Password (min 8 chars)"}
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-cream-bg px-3.5 py-2.5 text-sm outline-none focus:border-forest-900"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-forest-900 py-3 text-sm font-bold text-white hover:bg-forest-800 disabled:opacity-60 cursor-pointer"
          >
            {loading
              ? isRtl ? "جاري الإنشاء..." : "Creating..."
              : isRtl ? "إنشاء الحساب" : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-xs text-forest-800/75">
          {isRtl ? "عندك حساب أصلاً؟ " : "Already have an account? "}
          <Link href="/sign-in" className="font-bold text-terracotta-600 hover:underline">
            {isRtl ? "دخول" : "Sign In"}
          </Link>
        </p>
      </div>
    </div>
  );
}
