"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Sparkles, CheckCircle2, Flame, Shield } from "lucide-react";

export default function HomePage() {
  const { isRtl } = useLocale();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Hero */}
      <section className="text-center max-w-2xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-surface px-4 py-1.5 text-xs font-semibold text-terracotta-600">
          <Sparkles className="h-3.5 w-3.5" />
          {isRtl ? "مساعد تغذية ذكي بدون تعقيد" : "AI-First Nutrition & Calorie Assistant"}
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-forest-900 sm:text-5xl leading-tight">
          {isRtl
            ? "احسب سعراتك ونظامك الغذائي بمحادثة وحدة مع ميزان AI"
            : "Track your calories and diet in one calm chat with Mizan AI"}
        </h1>

        <p className="text-base text-forest-800/80 sm:text-lg">
          {isRtl
            ? "اكتب شو أكلت بالعامية أو بالإنجليزي — من المنقوشة للطاووق — وميزان بيحسبلك السعرات والبروتين والكارب والدهون بدقة، وبيحفظ وجبتك بكبسة زر."
            : "Tell Mizan what you ate — from Manousheh to grilled chicken — and get accurate calories and macros with one-click meal logging."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/ai-assistant"
            className="rounded-2xl bg-forest-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-800 transition shadow-sm"
          >
            {isRtl ? "جرّب ميزان AI الآن" : "Open Mizan AI"}
          </Link>
          <Link
            href="/sign-up"
            className="rounded-2xl border border-border-warm bg-surface px-6 py-3.5 text-sm font-bold text-forest-900 hover:bg-cream-subtle transition"
          >
            {isRtl ? "إنشاء حساب مجاني" : "Create Free Account"}
          </Link>
        </div>
      </section>

      {/* 3 Simple Feature Cards */}
      <section className="mt-20 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-border-warm bg-surface p-6 space-y-2">
          <Flame className="h-6 w-6 text-terracotta-600" />
          <h3 className="font-bold text-forest-900">
            {isRtl ? "حساب دقيق للماكروز" : "Accurate Macro Math"}
          </h3>
          <p className="text-sm text-forest-800/75">
            {isRtl
              ? "مرتبط بقاعدة بيانات أكلات شرقية وعالمية لحساب السعرات والبروتين والكارب والدهون."
              : "Grounded in verified Levantine and global food data for reliable numbers."}
          </p>
        </div>

        <div className="rounded-2xl border border-border-warm bg-surface p-6 space-y-2">
          <CheckCircle2 className="h-6 w-6 text-forest-800" />
          <h3 className="font-bold text-forest-900">
            {isRtl ? "تسجيل وجبات بتأكيدك" : "Confirm-Before-Save"}
          </h3>
          <p className="text-sm text-forest-800/75">
            {isRtl
              ? "المساعد بيقترحلك بطاقة الوجبة، وما بتنسجل بيومك إلا بس تكبس زر التأكيد."
              : "Mizan previews the nutrition card and only logs the meal when you confirm."}
          </p>
        </div>

        <div className="rounded-2xl border border-border-warm bg-surface p-6 space-y-2">
          <Shield className="h-6 w-6 text-macro-protein" />
          <h3 className="font-bold text-forest-900">
            {isRtl ? "خفيف، سريع، وآمن" : "Fast, Clean & Secure"}
          </h3>
          <p className="text-sm text-forest-800/75">
            {isRtl
              ? "دخول سريع عبر Google أو الإيميل، مع تشفير كامل للجلسات وكلمات السر."
              : "Sign in seamlessly with Google or email, backed by scrypt & HttpOnly sessions."}
          </p>
        </div>
      </section>
    </div>
  );
}
