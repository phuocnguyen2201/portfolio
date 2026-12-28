import { useContext } from "react";
import { LanguageContext } from "./languageContext";

/** `t` holds the UI text and `projects` the project list, both in the current language. */
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
