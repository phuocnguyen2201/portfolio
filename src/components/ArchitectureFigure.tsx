import type { ArchitectureDiagram } from "../data/projects";
import { useLanguage } from "../context/useLanguage";
import { useTheme } from "../context/useTheme";

type Props = {
  diagram: ArchitectureDiagram;
  /** Section caption, e.g. "04 — Architecture". */
  label: string;
};

/**
 * Architecture diagram for a project page. The wide drawing needs about 1030px to be
 * readable, so narrower windows get the stacked one instead of a shrunken copy.
 */
const ArchitectureFigure = ({ diagram, label }: Props) => {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const src = (layout: "wide" | "stacked") =>
    `${import.meta.env.BASE_URL}architecture/${diagram.name}-${layout}-${isDark ? "dark" : "light"}.svg`;

  return (
    <section aria-labelledby="architecture-title" className="bp-panel mt-6 px-2 py-5 md:p-6">
      <div className="flex flex-col gap-3.5 px-3 md:px-2">
        <span className="bp-label">{label}</span>
        <h2 id="architecture-title" className="m-0 text-[28px] font-bold md:text-[32px]">{diagram.title}</h2>
        <p className="bp-muted m-0 text-base leading-relaxed md:text-[17px]">{diagram.caption}</p>
        {t.project.diagramNote && <p className="bp-muted m-0 text-base leading-relaxed md:text-[17px]">{t.project.diagramNote}</p>}
      </div>
      <picture>
        <source media="(min-width: 1200px)" srcSet={src("wide")} width={diagram.wide[0]} height={diagram.wide[1]} />
        <img
          src={src("stacked")}
          width={diagram.stacked[0]}
          height={diagram.stacked[1]}
          alt={diagram.alt}
          loading="lazy"
          decoding="async"
          className="mx-auto mt-6 block h-auto w-full max-w-[420px] min-[1200px]:max-w-none"
        />
      </picture>
      <details className="mt-5 px-3 md:px-2">
        <summary className="bp-mono bp-line-text cursor-pointer py-3 text-sm font-medium underline underline-offset-4">
          {t.project.diagramText}
        </summary>
        {diagram.text.map(({ heading, items }) => (
          <div key={heading} className="mt-4">
            <h3 className="m-0 text-lg font-bold">{heading}</h3>
            <ul className="m-0 mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed md:text-base">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </details>
    </section>
  );
};

export default ArchitectureFigure;
