// ─── Language Controller ───────────────────────────────────────────────────────
// Mirrors Flutter's LocalizationsDelegates + ChangeNotifierProvider
// Manages: active language (en | ar), RTL direction, and live toggle

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { Lang, t as translate } from "../i18n/translations";

interface LanguageState {
  lang: Lang;          // Current active language
  isRTL: boolean;      // true when lang === "ar"
  toggleLang: () => void;
  t: (key: string) => string; // Bound translation helper
}

const LanguageContext = createContext<LanguageState | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Initialise from localStorage so preference survives refresh
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem("courtbook_lang");
      return stored === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  });

  const isRTL = lang === "ar";

  // ── Sync document dir & lang attributes (mirrors Flutter's Directionality widget) ──
  useEffect(() => {
    document.documentElement.setAttribute("dir", isRTL ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
    // Swap font for Arabic — use system Arabic fonts
    document.body.style.fontFamily = isRTL
      ? "'Segoe UI', 'Tahoma', 'Arial', sans-serif"
      : "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    try {
      localStorage.setItem("courtbook_lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang, isRTL]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  // Bound helper — no need to pass lang everywhere
  const t = useCallback(
    (key: string) => translate(key, lang),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, isRTL, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** useLanguage — consume lang context in any component (like Flutter's context.l10n) */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be inside LanguageProvider");
  return ctx;
}
