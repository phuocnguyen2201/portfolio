import { projects as englishProjects, type Project } from "../data/projects";
import type { Lang } from "./languages";
import { en } from "./locales/en";
import type { Messages, ProjectText, ProjectTexts } from "./types";

export interface Locale {
  lang: Lang;
  t: Messages;
  projects: Project[];
}

export const englishLocale: Locale = { lang: "en", t: en, projects: englishProjects };

// Each language is its own chunk, so visitors download only the one they read.
const loaders: Record<Exclude<Lang, "en">, () => Promise<[Messages, ProjectTexts]>> = {
  sv: () => Promise.all([import("./locales/sv").then((m) => m.sv), import("./locales/sv.projects").then((m) => m.projects)]),
  fi: () => Promise.all([import("./locales/fi").then((m) => m.fi), import("./locales/fi.projects").then((m) => m.projects)]),
  fr: () => Promise.all([import("./locales/fr").then((m) => m.fr), import("./locales/fr.projects").then((m) => m.projects)]),
  de: () => Promise.all([import("./locales/de").then((m) => m.de), import("./locales/de.projects").then((m) => m.projects)]),
  es: () => Promise.all([import("./locales/es").then((m) => m.es), import("./locales/es.projects").then((m) => m.projects)]),
  it: () => Promise.all([import("./locales/it").then((m) => m.it), import("./locales/it.projects").then((m) => m.projects)]),
  zh: () => Promise.all([import("./locales/zh").then((m) => m.zh), import("./locales/zh.projects").then((m) => m.projects)]),
};

const translate = (project: Project, text?: ProjectText): Project => {
  if (!text) return project;
  const { journey, architecture, ...rest } = text;
  return {
    ...project,
    ...rest,
    journey: project.journey.map((step, i) => ({ ...step, ...journey?.[i] })),
    architecture: project.architecture && { ...project.architecture, ...architecture },
  };
};

export const loadLocale = async (lang: Lang): Promise<Locale> => {
  if (lang === "en") return englishLocale;
  const [t, texts] = await loaders[lang]();
  return { lang, t, projects: englishProjects.map((p) => translate(p, texts[p.slug])) };
};
