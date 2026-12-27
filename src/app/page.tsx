"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Scale,
  Flame,
  Database,
  Utensils,
  LineChart,
  CheckCircle2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Leaf,
} from "lucide-react";

interface PlatformStats {
  foodsCount: number;
  categoriesCount: number;
  mealsLoggedCount: number;
  nutrientsTracked: number;
}

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion || value === 0) {
      setDisplay(value);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const { isRtl } = useLocale();
  const reduceMotion = useReducedMotion();
  const tipsScrollRef = useRef<HTMLDivElement>(null);

  const [stats, setStats] = useState<PlatformStats>({
    foodsCount: 572,
    categoriesCount: 12,
    mealsLoggedCount: 0,
    nutrientsTracked: 4,
  });

  useEffect(() => {
    fetch("/api/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setStats(data);
      })
      .catch(() => {});
  }, []);

  const scrollTips = (dir: "left" | "right") => {
    if (!tipsScrollRef.current) return;
    const offset = dir === "left" ? -340 : 340;
    tipsScrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
  };

  const nutritionTips = isRtl
    ? [
        {
          tag: "البروتين",
          title: "كيف تختار مصدراً جيداً للبروتين؟",
          body: "ركّز على نسبة البروتين مقارنة بالسعرات. صدر الدجاج، البيض، اللبنة قليلة الدسم، والعدس تمنحك شبعاً أطول وكتلة عضلية أفضل.",
        },
        {
          tag: "مفاهيم أساسية",
          title: "ما الفرق بين السعرات والبروتين؟",
          body: "السعرات هي إجمالي الطاقة في الطعام، أما البروتين فهو عنصر بنائي يمنح 4 سعرات لكل غرام ويساعد في الحفاظ على العضلات أثناء خسارة الوزن.",
        },
        {
          tag: "قراءة الملصقات",
          title: "كيف تقرأ المعلومات الغذائية بذكاء؟",
          body: "انتبه دائماً لحجم الحصة (Serving Size) أولاً؛ أحياناً تكون الأرقام المكتوبة لـ 30 غراماً فقط بينما العبوة تحتوي 120 غراماً.",
        },
        {
          tag: "التوازن اليومي",
          title: "كيف تبني وجبة متوازنة بسهولة؟",
          body: "اجعل نصف طبقك خضاراً وأليافاً، ربعه مصدراً واضحاً للبروتين، والربع الأخير كربوهيدرات معقدة مع ملعقة صغيرة من الدهون الصحية.",
        },
        {
          tag: "الدهون الصحية",
          title: "هل جميع الدهون سيئة فعلاً؟",
          body: "لا إطلاقاً. زيت الزيتون، المكسرات، والأفوكادو ضرورية للهرمونات وامتصاص الفيتامينات؛ المهم هو الكمية وليس المنع التام.",
        },
      ]
    : [
        {
          tag: "Protein",
          title: "How to pick a quality protein source?",
          body: "Look at the protein-to-calorie ratio. Chicken breast, eggs, strained yogurt, and lentils keep you fuller for longer.",
        },
        {
          tag: "Fundamentals",
          title: "Calories vs. Protein — what is the difference?",
          body: "Calories measure total energy, while protein (4 kcal/g) is a building block that protects muscle mass while managing weight.",
        },
        {
          tag: "Food Labels",
          title: "How to read nutrition facts accurately?",
          body: "Always check the serving size first—many packages list numbers for 30g even when the pack holds 120g.",
        },
        {
          tag: "Daily Balance",
          title: "How to build a balanced plate effortlessly?",
          body: "Fill half your plate with fiber-rich vegetables, a quarter with lean protein, and a quarter with smart carbs plus healthy fats.",
        },
        {
          tag: "Healthy Fats",
          title: "Are all dietary fats bad?",
          body: "Not at all. Olive oil, nuts, and avocado support hormones and vitamin absorption—portion awareness is what matters.",
        },
      ];

  return (
    <div className="overflow-x-hidden">
      {/* =========================================================
          SECTION 1 — HERO SECTION (White bg + Green & Orange touches)
      ========================================================= */}
      <section className="relative bg-white pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Subtle decorative background shapes */}
        <div className="pointer-events-none absolute -top-24 end-0 h-80 w-80 rounded-full bg-primary-green/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-accent-orange/5 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          {/* Copy Column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-primary-green/20 bg-off-white px-4 py-1.5 text-xs font-bold text-primary-green"
            >
              <span className="h-2 w-2 rounded-full bg-accent-orange" />
              {isRtl ? "منصة ميزان للتغذية الواعية" : "Mizan Mindful Nutrition Platform"}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-extrabold leading-[1.2] tracking-tight text-dark-green sm:text-5xl lg:text-[3.25rem]"
            >
              {isRtl ? (
                <>
                  افهم طعامك بوضوح، وعِش <span className="text-primary-green">التوازن</span> كل يوم.
                </>
              ) : (
                <>
                  Understand your food, live in <span className="text-primary-green">balance</span> every day.
                </>
              )}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-base leading-relaxed text-dark-green/75 sm:text-lg"
            >
              {isRtl
                ? "ميزان يجمع بين قاعدة بيانات غذائية دقيقة ومساعد ذكي يفهم أكلاتنا اليومية؛ لتعرف سعراتك، بروتينك، وتوازن وجباتك في ثوانٍ بدون تعقيد أو حرمان."
                : "Mizan pairs verified nutrition data with an intelligent assistant built for real everyday meals—giving you clear calories, macros, and calm daily tracking."}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-2xl bg-accent-orange px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-accent-orange-hover hover:-translate-y-0.5 transition"
              >
                {isRtl ? "ابدأ رحلتك" : "Start Your Journey"}
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <a
                href="#explore"
                className="inline-flex items-center gap-2 rounded-2xl border border-dark-green/15 bg-white px-6 py-3.5 text-sm font-bold text-dark-green hover:bg-off-white transition"
              >
                {isRtl ? "اكتشف المنصة" : "Explore Platform"}
              </a>
            </motion.div>
          </motion.div>

          {/* Creative Visual Composition (Nutrition Balance Art — Not a generic dashboard) */}
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-md rounded-[2rem] border border-border-warm bg-off-white p-6 sm:p-8 shadow-sm">
              {/* Central Balanced Plate / Ring Visual */}
              <div className="flex items-center justify-between border-b border-border-warm pb-4">
                <div>
                  <p className="text-xs font-bold text-primary-green">
                    {isRtl ? "تحليل وجبة فوري" : "Instant Meal Breakdown"}
                  </p>
                  <h3 className="text-lg font-extrabold text-dark-green">
                    {isRtl ? "طاووق دجاج مشوي مع سلطة" : "Grilled Chicken Tawook Bowl"}
                  </h3>
                </div>
                <span className="rounded-full bg-accent-orange px-3 py-1 text-xs font-extrabold text-white tabular-nums">
                  480 kcal
                </span>
              </div>

              {/* Visual Macro Balance Bars */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold">
                    <span className="text-dark-green">{isRtl ? "بروتين" : "Protein"}</span>
                    <span className="text-primary-green tabular-nums">44g</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "78%" }}
                      transition={{ duration: 0.9, delay: 0.25 }}
                      className="h-full rounded-full bg-primary-green"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold">
                    <span className="text-dark-green">{isRtl ? "كربوهيدرات" : "Carbs"}</span>
                    <span className="text-accent-orange tabular-nums">38g</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "54%" }}
                      transition={{ duration: 0.9, delay: 0.4 }}
                      className="h-full rounded-full bg-accent-orange"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold">
                    <span className="text-dark-green">{isRtl ? "دهون صحية" : "Healthy Fats"}</span>
                    <span className="text-dark-green/80 tabular-nums">14g</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "32%" }}
                      transition={{ duration: 0.9, delay: 0.55 }}
                      className="h-full rounded-full bg-dark-green"
                    />
                  </div>
                </div>
              </div>

              {/* Floating AI Confirmation Pill */}
              <motion.div
                animate={reduceMotion ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mt-6 flex items-center justify-between rounded-2xl border border-primary-green/20 bg-white px-4 py-3 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-green/10 text-primary-green">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-dark-green">
                      {isRtl ? "ميزان AI جاهز للتسجيل" : "Mizan AI Ready to Log"}
                    </p>
                    <p className="text-dark-green/60">
                      {isRtl ? "متبقي لك 1,120 سعرة اليوم" : "1,120 kcal remaining today"}
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-5 w-5 text-primary-green" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2 — ABOUT MIZAN (Soft Off-White bg)
      ========================================================= */}
      <section id="about" className="border-y border-border-warm bg-off-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="lg:col-span-5 space-y-4"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-accent-orange">
                {isRtl ? "عن ميزان" : "About Mizan"}
              </p>
              <h2 className="text-3xl font-extrabold leading-tight text-dark-green sm:text-4xl">
                {isRtl
                  ? "لماذا أنشأنا ميزان؟ لأن التغذية لا يجب أن تكون معادلة معقّدة."
                  : "Why we built Mizan: nutrition shouldn't feel like a math exam."}
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="lg:col-span-7 space-y-6 text-base leading-relaxed text-dark-green/80"
            >
              <p>
                {isRtl
                  ? "أغلب تطبيقات السعرات إمّا مزدحمة بجداول مرهقة، أو لا تفهم أكلاتنا اليومية مثل المنقوشة والمجدرة والطاووق. هنا جاءت فكرة ميزان: مساحة هادئة وواضحة تمنحك الحقيقة الغذائية لطعامك بلغتك الطبيعية."
                  : "Most calorie apps are either cluttered with overwhelming charts or don't recognize everyday regional dishes. Mizan was built to be a calm, honest space where you can understand what you eat in plain language."}
              </p>
              <p>
                {isRtl
                  ? "لا نعدك بحلول سحرية ولا أنظمة حرمان قاسية؛ نمنحك الوعي والأرقام الدقيقة لتبني عادات غذائية مستدامة تناسب يومك وهدفك الفعلي."
                  : "We don't promise overnight miracles or strict restriction. Instead, we give you reliable nutrition clarity so you can build sustainable habits that fit your real life."}
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-border-warm bg-white p-5">
                  <Scale className="h-5 w-5 text-primary-green mb-2" />
                  <h3 className="font-bold text-dark-green text-sm">
                    {isRtl ? "توازن بلا تطرف" : "Balance Over Extremes"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-dark-green/70">
                    {isRtl
                      ? "تفهم كيف تدخل وجباتك المفضلة ضمن احتياجك اليومي بذكاء ومرونة."
                      : "Learn how your favorite meals fit naturally into your daily targets."}
                  </p>
                </div>
                <div className="rounded-2xl border border-border-warm bg-white p-5">
                  <Leaf className="h-5 w-5 text-accent-orange mb-2" />
                  <h3 className="font-bold text-dark-green text-sm">
                    {isRtl ? "بيانات موثّقة لا تخمين" : "Grounded Data, Not Guesswork"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-dark-green/70">
                    {isRtl
                      ? "المساعد الذكي يستند إلى قاعدة بيانات غذائية فعلية قبل اقتراح أي رقم."
                      : "Our AI assistant references verified food records before suggesting values."}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3 — PLATFORM STATISTICS (Real DB Data + Animated Counters)
      ========================================================= */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl bg-dark-green px-6 py-12 text-white sm:px-12">
            <div className="mb-10 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">
                {isRtl ? "أرقام حقيقية من المنصة" : "Real Platform Numbers"}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                {isRtl ? "قاعدة بيانات فعلية تنمو مع كل وجبة" : "Verified nutrition data built for daily use"}
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border-s-2 border-primary-green ps-4">
                <p className="text-3xl font-extrabold sm:text-4xl">
                  <AnimatedCounter value={stats.foodsCount} />
                </p>
                <p className="mt-1 text-sm text-white/75">
                  {isRtl ? "صنف غذائي موثّق بالقاعدة" : "Verified Food Items"}
                </p>
              </div>

              <div className="border-s-2 border-accent-orange ps-4">
                <p className="text-3xl font-extrabold sm:text-4xl">
                  <AnimatedCounter value={stats.nutrientsTracked} />
                </p>
                <p className="mt-1 text-sm text-white/75">
                  {isRtl ? "عناصر غذائية أساسية لكل وجبة" : "Core Macros & Energy Tracked"}
                </p>
              </div>

              <div className="border-s-2 border-primary-green ps-4">
                <p className="text-3xl font-extrabold sm:text-4xl">
                  <AnimatedCounter value={stats.categoriesCount || 1} />
                </p>
                <p className="mt-1 text-sm text-white/75">
                  {isRtl ? "تصنيف غذائي متنوع" : "Food Categories"}
                </p>
              </div>

              <div className="border-s-2 border-accent-orange ps-4">
                <p className="text-3xl font-extrabold sm:text-4xl">
                  <AnimatedCounter value={stats.mealsLoggedCount} suffix="+" />
                </p>
                <p className="mt-1 text-sm text-white/75">
                  {isRtl ? "وجبة مسجّلة عبر ميزان" : "Meals Logged on Mizan"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4 — EXPLORE WHAT YOU CAN DO (Asymmetric Bento Layout)
      ========================================================= */}
      <section id="explore" className="bg-off-white py-20 lg:py-24 border-t border-border-warm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-primary-green">
              {isRtl ? "اكتشف قدرات ميزان" : "Explore What You Can Do"}
            </p>
            <h2 className="text-3xl font-extrabold text-dark-green sm:text-4xl">
              {isRtl ? "كل ما تحتاجه لمتابعة تغذيتك في تجربة واحدة" : "Everything you need to stay mindful, connected"}
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Featured Large Block: AI Assistant */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-primary-green/20 bg-white p-8 shadow-sm hover:border-primary-green/50 transition"
            >
              <div className="space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-green/10 text-primary-green">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-dark-green">
                  {isRtl ? "مساعد التغذية الذكي (Mizan AI)" : "AI Nutrition Assistant (Mizan AI)"}
                </h3>
                <p className="text-sm leading-relaxed text-dark-green/75 max-w-lg">
                  {isRtl
                    ? "تحدث مع ميزان بالعامية أو الإنجليزية كأنك تتكلم مع صديق خبير: «أكلت منقوشة زعتر و150 غرام صدر دجاج» — وسيحسبلك التفاصيل الدقيقة فوراً."
                    : "Chat naturally in Arabic or English about what you ate, and get instant, grounded nutrition breakdowns tailored to your daily target."}
                </p>
              </div>
              <div className="pt-6">
                <Link
                  href="/ai-assistant"
                  className="inline-flex items-center gap-2 text-sm font-bold text-accent-orange hover:underline"
                >
                  {isRtl ? "جرّب المساعد الذكي الآن" : "Open Mizan AI"}
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Right Stack: Two Distinct Blocks */}
            <div className="lg:col-span-5 grid gap-5">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-3xl border border-border-warm bg-white p-6 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-orange/10 text-accent-orange">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark-green">
                      {isRtl ? "المعلومات الغذائية والماكروز" : "Nutrition Facts & Macros"}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-dark-green/70">
                      {isRtl
                        ? "تفصيل دقيق للسعرات الحرارية والبروتين والكربوهيدرات والدهون لكل غرام."
                        : "Clear calories, protein, carbs, and fats calculated per gram."}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-3xl border border-border-warm bg-white p-6 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-green/10 text-primary-green">
                    <Utensils className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark-green">
                      {isRtl ? "تسجيل الوجبات بتأكيدك" : "Confirm-to-Log Meal Tracking"}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-dark-green/70">
                      {isRtl
                        ? "يعرض لك المساعد بطاقة الوجبة أولاً، وبكبسة زر واحدة تُحفظ في سجل يومك."
                        : "Preview every meal card first and save it to your daily log with one click."}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Full-Width Split Strip */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-6 rounded-3xl border border-border-warm bg-white p-6 flex items-start gap-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dark-green/10 text-dark-green">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-dark-green">
                  {isRtl ? "محرك أطعمة شرقية وعالمية" : "Regional & Global Food Intelligence"}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-dark-green/70">
                  {isRtl
                    ? "مدعوم بقاعدة بيانات تضم مئات الأصناف الحقيقية الموزونة لكل 100 غرام."
                    : "Backed by hundreds of real regional and international food items per 100g."}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-6 rounded-3xl border border-border-warm bg-white p-6 flex items-start gap-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-orange/10 text-accent-orange">
                <LineChart className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-dark-green">
                  {isRtl ? "متابعة يومية مخصصة لهدفك" : "Personalized Daily Insights"}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-dark-green/70">
                  {isRtl
                    ? "يعرف ميزان ما استهلكته اليوم والمتبقي من هدفك ليقترح عليك خيارات ذكية."
                    : "Mizan tracks what you consumed today and adapts recommendations to your remaining target."}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5 — SMART TIPS (Horizontal Scrolling Editorial Blocks)
      ========================================================= */}
      <section id="tips" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-orange">
                <BookOpen className="h-3.5 w-3.5" />
                {isRtl ? "تعلّم بذكاء" : "Nutrition Education"}
              </p>
              <h2 className="text-3xl font-extrabold text-dark-green sm:text-4xl">
                {isRtl ? "نصائح قصيرة تغيّر نظرتك للطعام" : "Smart tips that clarify nutrition"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollTips(isRtl ? "right" : "left")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-off-white text-dark-green hover:border-primary-green transition cursor-pointer"
                aria-label="Scroll Previous"
              >
                {isRtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
              </button>
              <button
                onClick={() => scrollTips(isRtl ? "left" : "right")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-off-white text-dark-green hover:border-primary-green transition cursor-pointer"
                aria-label="Scroll Next"
              >
                {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div
            ref={tipsScrollRef}
            className="no-scrollbar flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          >
            {nutritionTips.map((tip, idx) => (
              <motion.article
                key={idx}
                whileHover={reduceMotion ? {} : { y: -4 }}
                className="min-w-[290px] sm:min-w-[340px] max-w-[340px] shrink-0 snap-start rounded-3xl border border-border-warm bg-off-white p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold text-primary-green border border-border-warm">
                    {tip.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-dark-green leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-dark-green/75">
                    {tip.body}
                  </p>
                </div>
                <div className="h-1 w-12 rounded-full bg-accent-orange/70" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6 — WHY MIZAN? (Editorial Split Layout)
      ========================================================= */}
      <section className="border-t border-border-warm bg-off-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-primary-green">
                {isRtl ? "لماذا ميزان مختلف؟" : "Why Mizan?"}
              </p>
              <h2 className="text-3xl font-extrabold text-dark-green sm:text-4xl leading-tight">
                {isRtl
                  ? "صُمم ليكون سريعاً كرسالة، ودقيقاً كأداة احترافية."
                  : "Designed to feel as quick as a message, and as reliable as a lab scale."}
              </h2>
              <p className="text-sm leading-relaxed text-dark-green/75">
                {isRtl
                  ? "بدل أن تضيع 10 دقائق تبحث في قوائم طويلة لتسجيل وجبة واحدة، اكتب ما أكلته في سطر واحد ودع ميزان يقوم بالحسابات الدقيقة نيابةً عنك."
                  : "Instead of spending 10 minutes scrolling endless lists to log one meal, write a single sentence and let Mizan handle the math accurately."}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl border border-border-warm bg-white p-5 flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-green text-white font-extrabold">
                  01
                </div>
                <div>
                  <h4 className="font-bold text-dark-green text-sm">
                    {isRtl ? "عربي وإنجليزي بطلاقة كاملة" : "Native Arabic & English Support"}
                  </h4>
                  <p className="text-xs text-dark-green/70 mt-0.5">
                    {isRtl ? "تبديل فوري للغة واتجاه الصفحة مع فهم كامل للأكلات المحلية." : "Instant RTL/LTR switching with deep awareness of regional dishes."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-5 flex items-center gap-4 lg:ms-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-orange text-white font-extrabold">
                  02
                </div>
                <div>
                  <h4 className="font-bold text-dark-green text-sm">
                    {isRtl ? "خصوصية وأمان من اليوم الأول" : "Privacy & Security First"}
                  </h4>
                  <p className="text-xs text-dark-green/70 mt-0.5">
                    {isRtl ? "دخول آمن عبر Google أو البريد، مع جلسات مشفّرة بالكامل." : "Secure Google OAuth or email sign-in with encrypted HttpOnly sessions."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-border-warm bg-white p-5 flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-dark-green text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-green text-sm">
                    {isRtl ? "لا تسجيل تلقائي بدون إذنك" : "Zero Unwanted Auto-Logging"}
                  </h4>
                  <p className="text-xs text-dark-green/70 mt-0.5">
                    {isRtl ? "أنت دائماً صاحب القرار بتأكيد كل وجبة قبل حفظها في يومك." : "You stay in control—every meal is logged only when you confirm."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 7 — FINAL CALL TO ACTION
      ========================================================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-[2.25rem] border border-primary-green/20 bg-off-white px-6 py-14 sm:px-12 space-y-6"
          >
            <h2 className="text-3xl font-extrabold text-dark-green sm:text-4xl">
              {isRtl ? "جاهز تبدأ علاقة أوضح مع طعامك؟" : "Ready for a clearer relationship with your food?"}
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-dark-green/75 sm:text-base">
              {isRtl
                ? "أنشئ حسابك المجاني في ثوانٍ وابدأ أول محادثة مع ميزان AI اليوم."
                : "Create your free account in seconds and start your first chat with Mizan AI today."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-2xl bg-accent-orange px-8 py-4 text-sm font-bold text-white shadow-sm hover:bg-accent-orange-hover transition"
              >
                {isRtl ? "ابدأ رحلتك مجاناً" : "Start Free Now"}
                <ArrowIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/ai-assistant"
                className="inline-flex items-center gap-2 rounded-2xl border border-dark-green/15 bg-white px-7 py-4 text-sm font-bold text-dark-green hover:bg-off-white transition"
              >
                {isRtl ? "فتح ميزان AI" : "Open Mizan AI"}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}