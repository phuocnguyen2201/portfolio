import type { en } from "./locales/en";

/** Every UI string. English defines the shape, so a missing translation fails the type check. */
export type Messages = typeof en;

/**
 * Translated text for one project in src/data/projects.ts. Lists are matched by position,
 * so they must have the same number of entries, in the same order, as the English ones.
 */
export interface ProjectText {
  title?: string;
  description: string;
  details: string;
  story?: string;
  journey?: { title: string; description: string }[];
  liveLabel?: string;
  /** Only for non-technical tags. Technology names stay in English. */
  tags?: string[];
  techStack?: string[];
  architecture?: {
    title: string;
    caption: string;
    alt: string;
    text: { heading: string; items: string[] }[];
  };
}

/** Keyed by project slug. A project without an entry is shown in English. */
export type ProjectTexts = Record<string, ProjectText>;
