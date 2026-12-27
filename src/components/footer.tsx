"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { MizanLogo } from "./MizanLogo";

export function Footer() {
  const { isRtl } = useLocale();

  return (
    <footer className="border-t border-border-warm bg-off-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <MizanLogo size={34} />
              <span className="text-lg font-extrabold tracking-tight text-dark-green">
                {isRtl ? "ميزان" : "Mizan"}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-dark-green/70">
              {isRtl
                ? "منصة تغذية ذكية تساعدك تفهم طعامك وتحسب سعراتك وماكروزك بوضوح وتوازن، بدون تعقيد."
                : "A calm, intelligent nutrition platform helping you understand your food, calories, and macros with clarity."}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-dark-green/60">
              {isRtl ? "المنصة" : "Platform"}
            </h4>
            <ul className="space-y-2 text-sm font-medium text-dark-green/80">
              <li>
                <Link href="/" className="hover:text-primary-green transition">
                  {isRtl ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="hover:text-primary-green transition">
                  {isRtl ? "ميزان AI" : "Mizan AI"}
                </Link>
              </li>
              <li>
                <a href="#about" className="hover:text-primary-green transition">
                  {isRtl ? "عن ميزان" : "About Mizan"}
                </a>
              </li>
              <li>
                <a href="#tips" className="hover:text-primary-green transition">
                  {isRtl ? "نصائح تغذوية" : "Nutrition Tips"}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-dark-green/60">
              {isRtl ? "الحساب" : "Account"}
            </h4>
            <ul className="space-y-2 text-sm font-medium text-dark-green/80">
              <li>
                <Link href="/sign-in" className="hover:text-accent-orange transition">
                  {isRtl ? "تسجيل الدخول" : "Sign In"}
                </Link>
              </li>
              <li>
                <Link href="/sign-up" className="hover:text-accent-orange transition">
                  {isRtl ? "إنشاء حساب" : "Create Account"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-6 text-xs text-dark-green/60">
          <p>
            © {new Date().getFullYear()} {isRtl ? "ميزان (Mizan). جميع الحقوق محفوظة." : "Mizan. All rights reserved."}
          </p>
          <p>
            {isRtl ? "التغذية الواعية تبدأ بالفهم." : "Mindful nutrition starts with clarity."}
          </p>
        </div>
      </div>
    </footer>
  );
}