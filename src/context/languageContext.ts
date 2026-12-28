import { createContext } from "react";
import type { Lang } from "../i18n/languages";
import type { Locale } from "../i18n/loadLocale";

export interface LanguageContextType extends Locale {
  /** Loads the language, switches to it and remembers it. Rejects if it can't be loaded. */
  setLanguage: (lang: Lang) => Promise<void>;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
