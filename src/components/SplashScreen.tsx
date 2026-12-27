"use client";

import { useEffect, useState } from "react";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // يظهر مرة واحدة لكل جلسة (إذا بدك يطلع مع كل Refresh احذف الـ 3 سطور الجاية)
    if (sessionStorage.getItem("mizan_splash_seen")) {
      setVisible(false);
      return;
    }

    const fadeTimer = setTimeout(() => {
      setFading(true);
      sessionStorage.setItem("mizan_splash_seen", "1");
    }, 2000); // مدة بقاء اللوجو: ثانيتين (2000ms) — غيرها لـ 2500 أو 3000 إذا بدك

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream-bg transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-900 text-2xl font-extrabold text-cream-bg shadow-lg animate-pulse">
          M
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-forest-900">
            ميزان <span className="text-terracotta-600">AI</span>
          </h1>
          <p className="mt-1 text-xs font-medium text-forest-800/70">
            Mizan — Smart Nutrition Assistant
          </p>
        </div>

        {/* شريط تحميل ناعم تحت اللوجو */}
        <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-border-warm">
          <div className="h-full w-full origin-right animate-[pulse_1.2s_ease-in-out_infinite] rounded-full bg-terracotta-600" />
        </div>
      </div>
    </div>
  );
}