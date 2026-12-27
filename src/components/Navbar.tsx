"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Sparkles, Globe, LogOut, ShieldCheck } from "lucide-react";

interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function Navbar() {
  const { isRtl, toggleLocale } = useLocale();
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/sign-out", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-cream-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-forest-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-forest-900 text-cream-bg text-sm">
            M
          </span>
          <span className="text-lg tracking-tight">
            {isRtl ? "ميزان" : "Mizan"}
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5 text-sm font-medium">
          <Link href="/" className="text-forest-800 hover:text-terracotta-600 transition">
            {isRtl ? "الرئيسية" : "Home"}
          </Link>

          <Link
            href="/ai-assistant"
            className="flex items-center gap-1.5 text-forest-900 hover:text-terracotta-600 transition font-semibold"
          >
            <Sparkles className="h-4 w-4 text-terracotta-600" />
            {isRtl ? "ميزان AI" : "Mizan AI"}
          </Link>

          {user?.role === "SUPER_ADMIN" && (
            <Link
              href="/admin"
              className="flex items-center gap-1 rounded-lg bg-forest-900/10 px-2.5 py-1 text-xs font-semibold text-forest-900 hover:bg-forest-900/20"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {isRtl ? "الأدمن" : "Admin"}
            </Link>
          )}

          <button
            onClick={toggleLocale}
            className="flex items-center gap-1 rounded-lg border border-border-warm bg-surface px-2.5 py-1.5 text-xs font-semibold text-forest-800 hover:bg-cream-subtle cursor-pointer"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5" />
            {isRtl ? "EN" : "عربي"}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 rounded-xl border border-border-warm px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-cream-subtle cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              {isRtl ? "خروج" : "Sign Out"}
            </button>
          ) : (
            <Link
              href="/sign-in"
              className="rounded-xl bg-forest-900 px-4 py-2 text-xs font-semibold text-white hover:bg-forest-800 transition"
            >
              {isRtl ? "دخول" : "Sign In"}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
