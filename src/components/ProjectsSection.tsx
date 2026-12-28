import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import { projectPart } from "../data/projects";
import ProjectThumbnail from "./ProjectThumbnail";
import SectionHeading from "./SectionHeading";

/**
 * "Selected work" on the home page: featured projects, one slide at a time.
 * No autoplay, so nothing moves unless the visitor asks (WCAG 2.2.2).
 */
const ProjectsSection = () => {
  const { t, projects } = useLanguage();
  const featured = projects.filter((p) => p.featured);
  const [index, setIndex] = useState(0);
  const count = featured.length;
  if (count === 0) return null;

  const current = featured[index];
  const go = (k: number) => setIndex((k + count) % count);

  return (
    <section id="projects" aria-labelledby="selected-work">
      <SectionHeading
        id="selected-work"
        label={t.featured.label}
        title={t.featured.title}
        action={
          <Link to="/projects" className="bp-link">
            {t.featured.all}<span aria-hidden="true"> →</span>
          </Link>
        }
      />

      <div role="group" aria-roledescription={t.featured.carousel} aria-label={t.featured.title} className="bp-panel">
        <div aria-live="polite" className="p-4 md:p-7">
          <div
            role="group"
            aria-roledescription={t.featured.slide}
            aria-label={t.featured.position(index + 1, count)}
            className="grid gap-5 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-7">
              <ProjectThumbnail project={current} part={projectPart(current.slug)} decorative />
            </div>
            <div className="flex flex-col justify-center gap-3.5 md:col-span-5">
              <span className="bp-label">
                {t.common.part(projectPart(current.slug))} · {t.types[current.type]}
              </span>
              <h3 className="m-0 text-2xl font-bold leading-tight md:text-[32px]">
                <Link
                  to={`/project/${current.slug}`}
                  state={{ referrer: "home" }}
                  className="bp-hover-link underline decoration-2 underline-offset-4"
                >
                  {current.title}
                </Link>
              </h3>
              <p className="bp-muted m-0 text-[15px] leading-relaxed md:text-[17px]">{current.description}</p>
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0" aria-label={t.common.tags}>
                {current.tags.slice(0, 3).map((tag) => (
                  <li key={tag} className="bp-chip">{tag}</li>
                ))}
              </ul>
              <Link to={`/project/${current.slug}`} state={{ referrer: "home" }} className="bp-link self-start">
                {t.common.readNotes}<span aria-hidden="true"> →</span>
                <span className="sr-only">: {current.title}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-y-2 border-t-2 border-border px-3 py-2 md:px-7 md:py-3">
          <div className="flex items-center">
            {featured.map((p, k) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => go(k)}
                aria-label={t.featured.show(k + 1, p.title)}
                aria-current={k === index ? "true" : undefined}
                className="bp-hover-dot flex h-11 w-9 items-center justify-center md:w-11"
              >
                <span
                  className="block h-2 border-2 border-border transition-all"
                  style={{ width: k === index ? 26 : 8, background: k === index ? "var(--bp-line)" : "transparent" }}
                />
              </button>
            ))}
            <span className="bp-mono bp-muted ml-3 hidden text-[13px] sm:inline" aria-hidden="true">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          </div>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={() => go(index - 1)} aria-label={t.featured.previous} className="bp-hover-fill flex h-12 w-12 items-center justify-center border-2 border-border bp-line-text" style={{ background: "var(--bp-bg)" }}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={t.featured.next} className="bp-hover-fill flex h-12 w-12 items-center justify-center border-2 border-border bp-line-text" style={{ background: "var(--bp-bg)" }}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
