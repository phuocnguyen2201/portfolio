export type Lang = "en" | "sv" | "fi" | "fr" | "de" | "es" | "it" | "zh";

/**
 * Languages in the order the switcher shows them. `name` is each language's own name for itself.
 * `tag` is the value for `lang` attributes when the code alone isn't specific enough.
 */
export const languages: { code: Lang; name: string; tag?: string }[] = [
  { code: "en", name: "English" },
  { code: "sv", name: "Svenska" },
  { code: "fi", name: "Suomi" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "it", name: "Italiano" },
  { code: "zh", name: "简体中文", tag: "zh-Hans" },
];

export const langTag = (code: Lang): string => languages.find((l) => l.code === code)?.tag ?? code;

const STORAGE_KEY = "lang";

const isLang = (value: string | null): value is Lang => languages.some((l) => l.code === value);

/** The visitor's saved choice, then the first browser language we support, then English. */
export const detectLanguage = (): Lang => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // Storage can be blocked; fall through to the browser's languages.
  }
  for (const tag of navigator.languages ?? []) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLang(base)) return base;
  }
  return "en";
};

export const saveLanguage = (lang: Lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // The choice still applies to this visit.
  }
};
