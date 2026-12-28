import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { langTag, saveLanguage, type Lang } from "../i18n/languages";
import { loadLocale, type Locale } from "../i18n/loadLocale";
import { LanguageContext } from "./languageContext";

export const LanguageProvider = ({ initial, children }: { initial: Locale; children: ReactNode }) => {
  const [locale, setLocale] = useState(initial);
  const latestRequest = useRef(0);

  // Screen readers pick their voice, and browsers their hyphenation, from <html lang> (WCAG 3.1.1).
  useLayoutEffect(() => {
    document.documentElement.lang = langTag(locale.lang);
    document.querySelector('meta[name="description"]')?.setAttribute("content", locale.t.meta.description);
  }, [locale]);

  const setLanguage = useCallback(async (lang: Lang) => {
    const request = ++latestRequest.current;
    const next = await loadLocale(lang);
    // A slower, older request must not replace a newer choice.
    if (request !== latestRequest.current) return;
    setLocale(next);
    saveLanguage(lang);
  }, []);

  const value = useMemo(() => ({ ...locale, setLanguage }), [locale, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
