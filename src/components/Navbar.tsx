"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { MizanLogo } from "./MizanLogo";
import { Sparkles, Globe, LogOut, ShieldCheck, Menu, X } from "lucide-react";

interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function Navbar() {
  const { isRtl, toggleLocale } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/sign-out", { method: "POST" });
    setUser(null);
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  const navLinkClass = (href: string) =>
    `px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
      pathname === href
        ? "bg-off-white text-primary-green"
        : "text-dark-green/80 hover:text-primary-green hover:bg-off-white/70"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border-warm bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <MizanLogo size={36} className="transition-transform group-hover:scale-105" />
          <span className="text-xl font-extrabold tracking-tight text-dark-green">
            {isRtl ? "ميزان" : "Mizan"}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          <Link href="/" className={navLinkClass("/")}>
            {isRtl ? "الرئيسية" : "Home"}
          </Link>
          <a
            href="/#about"
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-dark-green/80 hover:text-primary-green hover:bg-off-white/70 transition"
          >
            {isRtl ? "عن ميزان" : "About"}
          </a>
          <a
            href="/#tips"
            className="px-3 py-1.5 rounded-lg text-sm font-semibold text-dark-green/80 hover:text-primary-green hover:bg-off-white/70 transition"
          >
            {isRtl ? "نصائح" : "Tips"}
          </a>
          <Link
            href="/ai-assistant"
            className={`flex items-center gap-1.5 ${navLinkClass("/ai-assistant")}`}
          >
            <Sparkles className="h-4 w-4 text-accent-orange" />
            {isRtl ? "ميزان AI" : "Mizan AI"}
          </Link>
          {user?.role === "SUPER_ADMIN" && (
            <Link
              href="/admin"
              className="flex items-center gap-1 rounded-lg bg-dark-green/10 px-2.5 py-1.5 text-xs font-bold text-dark-green hover:bg-dark-green/15 transition"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {isRtl ? "الأدمن" : "Admin"}
            </Link>
          )}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 rounded-xl border border-border-warm bg-off-white px-3 py-2 text-xs font-bold text-dark-green hover:border-primary-green/40 transition cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-primary-green" />
            {isRtl ? "EN" : "عربي"}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-xl border border-border-warm px-3.5 py-2 text-xs font-bold text-dark-green hover:bg-off-white transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              {isRtl ? "خروج" : "Sign Out"}
            </button>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-xl px-3.5 py-2 text-xs font-bold text-dark-green hover:bg-off-white transition"
              >
                {isRtl ? "دخول" : "Sign In"}
              </Link>
              <Link
                href="/sign-up"
                className="rounded-xl bg-accent-orange px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-accent-orange-hover transition"
              >
                {isRtl ? "ابدأ رحلتك" : "Get Started"}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleLocale}
            className="rounded-lg border border-border-warm bg-off-white px-2.5 py-1.5 text-xs font-bold text-dark-green"
          >
            {isRtl ? "EN" : "عربي"}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-border-warm p-2 text-dark-green"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-warm bg-white px-4 py-4 space-y-2">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-dark-green">
            {isRtl ? "الرئيسية" : "Home"}
          </Link>
          <a href="/#about" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-dark-green">
            {isRtl ? "عن ميزان" : "About Mizan"}
          </a>
          <a href="/#tips" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-dark-green">
            {isRtl ? "نصائح تغذوية" : "Nutrition Tips"}
          </a>
          <Link href="/ai-assistant" onClick={() => setMobileOpen(false)} className="flex items-center gap-1.5 py-2 text-sm font-bold text-primary-green">
            <Sparkles className="h-4 w-4 text-accent-orange" />
            {isRtl ? "ميزان AI" : "Mizan AI"}
          </Link>
          {user?.role === "SUPER_ADMIN" && (
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-bold text-dark-green">
              {isRtl ? "لوحة الأدمن" : "Admin"}
            </Link>
          )}
          <div className="pt-2 border-t border-border-warm flex gap-2">
            {user ? (
              <button onClick={handleLogout} className="w-full rounded-xl border border-border-warm py-2.5 text-xs font-bold text-dark-green">
                {isRtl ? "تسجيل الخروج" : "Sign Out"}
              </button>
            ) : (
              <>
                <Link href="/sign-in" onClick={() => setMobileOpen(false)} className="flex-1 rounded-xl border border-border-warm py-2.5 text-center text-xs font-bold text-dark-green">
                  {isRtl ? "دخول" : "Sign In"}
                </Link>
                <Link href="/sign-up" onClick={() => setMobileOpen(false)} className="flex-1 rounded-xl bg-accent-orange py-2.5 text-center text-xs font-bold text-white">
                  {isRtl ? "ابدأ رحلتك" : "Get Started"}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}