"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Send, Sparkles, Check, Flame } from "lucide-react";

interface MealSuggestion {
  name: string;
  grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mealSuggestion?: MealSuggestion | null;
  logged?: boolean;
}

export default function AiAssistantPage() {
  const { isRtl } = useLocale();
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [target, setTarget] = useState(2000);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/ai/chat")
      .then(async (res) => {
        if (res.status === 401) {
          router.push("/sign-in");
          return;
        }
        const data = await res.json();
        setMessages(data.messages || []);
        if (data.todayTotals) setTotals(data.todayTotals);
        if (data.dailyTarget) setTarget(data.dailyTarget);
      })
      .finally(() => setCheckingAuth(false));
  }, [router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `local-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: "assistant",
            content: data.reply,
            mealSuggestion: data.mealSuggestion,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: `err-${Date.now()}`, role: "assistant", content: data.error || "Error" },
        ]);
      }
    } finally {
      setLoading(false);
    }
  }

  async function confirmLogMeal(msgId: string, meal: MealSuggestion) {
    const res = await fetch("/api/ai/log-meal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(meal),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, logged: true } : m))
      );
      setTotals((prev) => ({
        calories: prev.calories + meal.calories,
        protein: Math.round((prev.protein + meal.protein) * 10) / 10,
        carbs: Math.round((prev.carbs + meal.carbs) * 10) / 10,
        fat: Math.round((prev.fat + meal.fat) * 10) / 10,
      }));
    }
  }

  if (checkingAuth) {
    return (
      <div className="p-12 text-center text-sm text-forest-800/70">
        {isRtl ? "جاري التحميل..." : "Loading Mizan AI..."}
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-3xl flex-col px-4 py-4">
      {/* Daily Summary Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-warm bg-surface px-4 py-3 text-xs">
        <div className="flex items-center gap-2 font-bold text-forest-900">
          <Flame className="h-4 w-4 text-terracotta-600" />
          <span>
            {totals.calories} / {target} {isRtl ? "سعرة اليوم" : "kcal today"}
          </span>
        </div>
        <div className="flex items-center gap-4 font-semibold">
          <span className="text-macro-protein">P: {totals.protein}g</span>
          <span className="text-macro-carbs">C: {totals.carbs}g</span>
          <span className="text-macro-fat">F: {totals.fat}g</span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.length === 0 && (
          <div className="mt-12 text-center space-y-2">
            <Sparkles className="mx-auto h-8 w-8 text-terracotta-600" />
            <h2 className="text-lg font-bold text-forest-900">
              {isRtl ? "مرحباً بك في ميزان AI" : "Welcome to Mizan AI"}
            </h2>
            <p className="text-sm text-forest-800/70">
              {isRtl
                ? "جرّب تكتب: أكلت منقوشة زعتر و200 غرام صدر دجاج مشوي"
                : "Try typing: I ate a Zaatar Manousheh and 200g grilled chicken breast"}
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${
              m.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-forest-900 text-white"
                  : "border border-border-warm bg-surface text-forest-900"
              }`}
            >
              {m.content}
            </div>

            {m.mealSuggestion && (
              <div className="mt-2 w-full max-w-sm rounded-2xl border border-border-warm bg-cream-subtle p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-forest-900">
                    {m.mealSuggestion.name} ({m.mealSuggestion.grams}g)
                  </span>
                  <span className="rounded-full bg-terracotta-600 px-2.5 py-0.5 text-xs font-bold text-white">
                    {m.mealSuggestion.calories} kcal
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                  <div className="rounded-xl bg-surface p-2 text-macro-protein">
                    {isRtl ? "بروتين" : "Protein"}: {m.mealSuggestion.protein}g
                  </div>
                  <div className="rounded-xl bg-surface p-2 text-macro-carbs">
                    {isRtl ? "كارب" : "Carbs"}: {m.mealSuggestion.carbs}g
                  </div>
                  <div className="rounded-xl bg-surface p-2 text-macro-fat">
                    {isRtl ? "دهون" : "Fat"}: {m.mealSuggestion.fat}g
                  </div>
                </div>
                <button
                  disabled={m.logged}
                  onClick={() => confirmLogMeal(m.id, m.mealSuggestion!)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-forest-900 py-2 text-xs font-bold text-white hover:bg-forest-800 disabled:bg-green-700 cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  {m.logged
                    ? isRtl ? "تم تسجيل الوجبة" : "Meal Logged"
                    : isRtl ? "تأكيد وتسجيل الوجبة" : "Confirm & Log Meal"}
                </button>
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={sendMessage} className="flex gap-2 pt-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            isRtl ? "اكتب وجبتك أو سؤالك الغذائي..." : "Type your meal or nutrition question..."
          }
          className="flex-1 rounded-2xl border border-border-warm bg-surface px-4 py-3 text-sm outline-none focus:border-forest-900"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center rounded-2xl bg-forest-900 px-5 text-white hover:bg-forest-800 disabled:opacity-50 cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
