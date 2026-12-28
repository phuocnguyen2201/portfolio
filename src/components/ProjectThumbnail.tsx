import { useId, useState } from "react";
import type { Project } from "../data/projects";
import { useLanguage } from "../context/useLanguage";
import { useTheme } from "../context/useTheme";
import { toYouTubeEmbedUrl } from "../lib/youtube";

type Props = {
  project: Pick<Project, "title" | "type" | "thumbnail" | "introVideoUrl">;
  /** Letter or number shown as the "part" on the placeholder sheet, e.g. "A". */
  part?: string;
  className?: string;
  /** Set when a visible title sits next to the image, so screen readers don't hear it twice. */
  decorative?: boolean;
};

const MONO = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace";
const SANS = "'IBM Plex Sans', system-ui, sans-serif";

const THEMES = {
  light: { bg: "#FFFFFF", line: "#1D4ED8", ink: "#0B1F44", muted: "#3B4A66", minor: "rgba(29,78,216,0.08)", major: "rgba(29,78,216,0.18)" },
  dark: { bg: "#0B1220", line: "#60A5FA", ink: "#E6EEFF", muted: "#A9BBD8", minor: "rgba(96,165,250,0.10)", major: "rgba(96,165,250,0.22)" },
};

/** Width of a text in Latin characters; Chinese characters are nearly twice as wide. */
const textWidth = (text: string) => [...text].reduce((w, ch) => w + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 1.8 : 1), 0);

/** Split a title into at most two lines of about `max` characters, ending in "…" when cut. */
function wrapTitle(title: string, max = 15): string[] {
  const lines: string[] = [];
  let current = "";
  for (const word of title.split(/\s+/)) {
    if (current && textWidth(`${current} ${word}`) > max) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  lines.push(current);
  if (lines.length > 2) {
    let second = lines[1];
    while (textWidth(second) > max - 1) second = second.slice(0, -1);
    return [lines[0], `${second}…`];
  };
  return lines;
}

function youTubeStill(url?: string): string | null {
  if (!url) return null;
  const embed = toYouTubeEmbedUrl(url);
  return embed ? `https://i.ytimg.com/vi/${embed.split("/").pop()}/hqdefault.jpg` : null;
}

/**
 * Cover image for a project card. Uses, in order: the project's own thumbnail,
 * the still of its YouTube intro video, or a blueprint-style placeholder sheet.
 */
const ProjectThumbnail = ({ project, part = "", className = "", decorative = false }: Props) => {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const uid = useId().replace(/:/g, "");
  const imageAlt = decorative ? "" : t.thumbnail.preview(project.title);
  // If the image fails to load (removed video, blocked host), fall back to the placeholder sheet.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const src = project.thumbnail ?? youTubeStill(project.introVideoUrl);
  if (src && failedSrc !== src) {
    return (
      <div className={`aspect-video w-full overflow-hidden ${className}`} style={{ background: "var(--bp-soft, transparent)" }}>
        <img
          src={src}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src)}
          className="block h-full w-full object-cover"
        />
      </div>
    );
  }

  return <BlueprintPlaceholder title={project.title} type={project.type} part={part} dark={isDark} id={uid} className={className} decorative={decorative} />;
};

type PlaceholderProps = {
  title: string;
  type: Project["type"];
  part: string;
  dark: boolean;
  id: string;
  className?: string;
  decorative?: boolean;
};

export const BlueprintPlaceholder = ({ title, type, part, dark, id, className = "", decorative = false }: PlaceholderProps) => {
  const { t } = useLanguage();
  const c = dark ? THEMES.dark : THEMES.light;
  const kind = type.toUpperCase();
  const typeLabel = t.types[type].toUpperCase();
  const lines = wrapTitle(title);
  const stampY = 132 + lines.length * 34 - 6 + 14;
  const label = part ? `${t.common.part(part).toUpperCase()} · ${typeLabel}` : typeLabel;
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : { role: "img", "aria-label": t.thumbnail.comingSoon(title) };

  return (
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" className={`block w-full h-auto ${className}`} {...a11y}>
      <defs>
        <pattern id={`mi-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke={c.minor} strokeWidth="1" />
        </pattern>
        <pattern id={`ma-${id}`} width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke={c.major} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill={c.bg} />
      <rect width="640" height="360" fill={`url(#mi-${id})`} />
      <rect width="640" height="360" fill={`url(#ma-${id})`} />
      <rect x="16" y="16" width="608" height="328" fill="none" stroke={c.line} strokeWidth="2" />
      <path d="M16 34V16H34M606 16H624V34M624 326V344H606M34 344H16V326" fill="none" stroke={c.line} strokeWidth="4" />

      <TypeDrawing kind={kind} line={c.line} bg={c.bg} />

      <text x="344" y="90" fill={c.line} fontFamily={MONO} fontSize="12" letterSpacing="2">{label}</text>
      {lines.map((text, i) => (
        <text key={i} x="344" y={132 + i * 34} fill={c.ink} fontFamily={SANS} fontSize="28" fontWeight="700">{text}</text>
      ))}

      <g transform={`translate(344 ${stampY})`}>
        <rect width="164" height="28" fill={c.bg} stroke={c.line} strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="82" y="18.5" fill={c.line} fontFamily={MONO} fontSize="11" letterSpacing="1.5" textAnchor="middle">{t.thumbnail.pending}</text>
      </g>

      <g fontFamily={MONO} fontSize="10" letterSpacing="1">
        <rect x="344" y="268" width="264" height="60" fill={c.bg} stroke={c.line} strokeWidth="1.5" />
        <line x1="344" y1="298" x2="608" y2="298" stroke={c.line} strokeWidth="1" />
        <line x1="476" y1="298" x2="476" y2="328" stroke={c.line} strokeWidth="1" />
        <text x="354" y="288" fill={c.muted}>{t.thumbnail.drawnBy}</text>
        <text x="598" y="288" fill={c.ink} textAnchor="end" fontWeight="500">BRUCE NG / THE BUILDER</text>
        <text x="354" y="317" fill={c.muted}>{t.thumbnail.sheet}</text>
        <text x="466" y="317" fill={c.ink} textAnchor="end">{part || "—"}</text>
        <text x="486" y="317" fill={c.muted}>{t.thumbnail.scale}</text>
        <text x="598" y="317" fill={c.ink} textAnchor="end">1:1</text>
      </g>
    </svg>
  );
};

const TypeDrawing = ({ kind, line, bg }: { kind: string; line: string; bg: string }) => {
  if (kind === "MOBILE") {
    return (
      <>
        <g fill="none" stroke={line} strokeWidth="2.5">
          <rect x="160" y="74" width="84" height="156" rx="12" fill={bg} />
          <rect x="170" y="94" width="64" height="112" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="190" y1="84" x2="214" y2="84" />
          <line x1="188" y1="218" x2="216" y2="218" />
          <path d="M136 74 V230 M130 74 H142 M130 230 H142" strokeWidth="1.5" />
          <path d="M160 254 H244 M160 248 V260 M244 248 V260" strokeWidth="1.5" />
        </g>
        <text x="124" y="156" fill={line} fontFamily={MONO} fontSize="11" textAnchor="middle" transform="rotate(-90 124 152)">844</text>
        <text x="202" y="276" fill={line} fontFamily={MONO} fontSize="11" textAnchor="middle">390</text>
      </>
    );
  }
  if (kind === "WEB") {
    return (
      <>
        <g fill="none" stroke={line} strokeWidth="2.5">
          <rect x="96" y="86" width="212" height="138" fill={bg} />
          <line x1="96" y1="108" x2="308" y2="108" />
          <circle cx="110" cy="97" r="3.5" />
          <circle cx="122" cy="97" r="3.5" />
          <circle cx="134" cy="97" r="3.5" />
          <g strokeWidth="1.5" strokeDasharray="4 4">
            <rect x="110" y="122" width="84" height="88" />
            <line x1="208" y1="128" x2="292" y2="128" />
            <line x1="208" y1="146" x2="280" y2="146" />
            <line x1="208" y1="164" x2="288" y2="164" />
          </g>
          <path d="M96 250 H308 M96 244 V256 M308 244 V256" strokeWidth="1.5" />
        </g>
        <text x="202" y="272" fill={line} fontFamily={MONO} fontSize="11" textAnchor="middle">1280</text>
      </>
    );
  }
  return (
    <>
      <g fill="none" stroke={line} strokeWidth="2.5">
        <path d="M202 80 L262 112 L262 186 L202 218 L142 186 L142 112 Z" fill={bg} />
        <path d="M142 112 L202 144 L262 112 M202 144 V218" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M118 250 H286 M118 244 V256 M286 244 V256" strokeWidth="1.5" />
      </g>
      <text x="202" y="272" fill={line} fontFamily={MONO} fontSize="11" textAnchor="middle">1:1</text>
    </>
  );
};

export default ProjectThumbnail;
