"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Locale = "ar" | "en";

interface LocaleContextType {
  locale: Locale;
  isRtl: boolean;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: "ar",
  isRtl: true,
  toggleLocale: () => {},
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");

  useEffect(() => {
    const saved = localStorage.getItem("mizan_locale") as Locale | null;
    if (saved === "ar" || saved === "en") {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => {
      const next = prev === "ar" ? "en" : "ar";
      localStorage.setItem("mizan_locale", next);
      return next;
    });
  };

  return (
    <LocaleContext.Provider
      value={{ locale, isRtl: locale === "ar", toggleLocale }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
