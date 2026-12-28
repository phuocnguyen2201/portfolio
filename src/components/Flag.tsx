import { useId, type ReactNode } from "react";
import type { Lang } from "../i18n/languages";

const stripes = (colors: [string, string, string], vertical: boolean) =>
  colors.map((fill, i) => (
    <rect key={i} fill={fill} {...(vertical ? { x: i * 8, width: 8, height: 16 } : { y: (i * 16) / 3, width: 24, height: 16 / 3 })} />
  ));

const nordicCross = (background: string, cross: string) => (
  <>
    <rect width="24" height="16" fill={background} />
    <path d="M9 0V16M0 8H24" stroke={cross} strokeWidth="3.5" />
  </>
);

const unionJack = (clip: string) => (
  <>
    <clipPath id={clip}>
      <path d="M12 8H24V16zM12 8V16H0zM12 8H0V0zM12 8V0H24z" />
    </clipPath>
    <rect width="24" height="16" fill="#012169" />
    <path d="M0 0L24 16M24 0L0 16" stroke="#FFF" strokeWidth="3.2" />
    <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="2.2" clipPath={`url(#${clip})`} />
    <path d="M12 0V16M0 8H24" stroke="#FFF" strokeWidth="5.4" />
    <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3.2" />
  </>
);

/**
 * Small flag next to a language name. Drawn as SVG because Windows shows flag emoji as letters.
 * Always decorative: the language name carries the meaning.
 */
const Flag = ({ lang }: { lang: Lang }) => {
  const clip = useId();
  const flags: Record<Lang, ReactNode> = {
    en: unionJack(clip),
    sv: nordicCross("#006AA7", "#FECC02"),
    fi: nordicCross("#FFFFFF", "#002F6C"),
    fr: stripes(["#0055A4", "#FFFFFF", "#EF4135"], true),
    de: stripes(["#000000", "#DD0000", "#FFCC00"], false),
    es: (
      <>
        <rect width="24" height="16" fill="#AA151B" />
        <rect y="4" width="24" height="8" fill="#F1BF00" />
      </>
    ),
    it: stripes(["#009246", "#FFFFFF", "#CE2B37"], true),
  };

  return (
    // The grey outline keeps white and black stripes visible on both themes.
    <svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true" focusable="false" className="shrink-0">
      {flags[lang]}
      <rect x="0.5" y="0.5" width="23" height="15" fill="none" stroke="#6B7280" />
    </svg>
  );
};

export default Flag;
