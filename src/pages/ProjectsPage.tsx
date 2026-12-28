import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Search } from "lucide-react";
import Layout from "../components/Layout";
import ProjectThumbnail from "../components/ProjectThumbnail";
import { useLanguage } from "../context/useLanguage";
import { projects as englishProjects, projectPart, type Project } from "../data/projects";

const PAGE_SIZE = 5;

const types: ("all" | Project["type"])[] = ["all", "mobile", "web", "ai", "others"];

/** Text a search looks through. Includes the English, so "accessibility" works in every language. */
const searchText = (p: Project) =>
  [p, englishProjects.find((e) => e.slug === p.slug) ?? p]
    .flatMap(({ title, description, tags }) => [title, description, ...tags])
    .join("\n")
    .toLowerCase();

const ProjectsPage = () => {
  const { t, projects } = useLanguage();
  const [query, setQuery] = useState("");
  const [type, setType] = useState<(typeof types)[number]>("all");
  const [shown, setShown] = useState(PAGE_SIZE);
  const focusTarget = useRef<number | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = t.meta.projects;
  }, [t]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesType = type === "all" || p.type === type;
      const matchesQuery = !q || searchText(p).includes(q);
      return matchesType && matchesQuery;
    });
  }, [projects, query, type]);

  const visible = filtered.slice(0, shown);
  const remaining = filtered.length - visible.length;

  // After "Load more", move keyboard focus to the first newly shown project.
  useEffect(() => {
    if (focusTarget.current === null) return;
    document.querySelector<HTMLAnchorElement>(`[data-project-index="${focusTarget.current}"]`)?.focus();
    focusTarget.current = null;
  }, [shown]);

  const loadMore = () => {
    focusTarget.current = shown;
    setShown((s) => s + PAGE_SIZE);
  };

  // Any new search or filter starts again from the first five.
  const changeQuery = (value: string) => {
    setQuery(value);
    setShown(PAGE_SIZE);
  };
  const changeType = (value: (typeof types)[number]) => {
    setType(value);
    setShown(PAGE_SIZE);
  };

  // On phones the next batch also loads as the visitor scrolls near the end of the list.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || remaining <= 0 || !window.matchMedia("(max-width: 767px)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShown((s) => s + PAGE_SIZE);
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [remaining]);

  return (
    <Layout>
      <section aria-labelledby="projects-title" className="flex flex-col gap-4 pb-8 pt-8 md:pt-12">
        <span className="bp-label">{t.projectsPage.label}</span>
        <h1 id="projects-title" className="m-0 text-[38px] font-bold leading-[1.06] tracking-[-0.01em] md:text-[56px]">
          {t.projectsPage.title}
        </h1>
        <p className="bp-muted m-0 max-w-[620px] text-base leading-relaxed md:text-[17px]">
          {t.projectsPage.intro}
        </p>

        <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-end md:gap-6">
          <label className="flex w-full flex-col gap-1.5 text-sm font-medium md:max-w-sm">
            {t.projectsPage.search}
            <span className="relative">
              <Search size={18} aria-hidden="true" className="bp-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => changeQuery(e.target.value)}
                placeholder={t.projectsPage.placeholder}
                className="bp-ink h-12 w-full border-2 border-border pl-10 pr-3 text-[15px] placeholder:text-[color:var(--bp-muted)]"
                style={{ background: "var(--bp-bg)" }}
              />
            </span>
          </label>
          <div role="group" aria-label={t.projectsPage.filter} className="flex flex-wrap gap-2">
            {types.map((value) => {
              const active = value === type;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => changeType(value)}
                  aria-pressed={active}
                  className="bp-hover-fill bp-mono min-h-[44px] border-2 border-border px-4 text-[13px] font-medium uppercase tracking-[0.06em]"
                  style={{
                    background: active ? "var(--bp-line)" : "var(--bp-bg)",
                    color: active ? "var(--bp-on-line)" : "var(--bp-line)",
                  }}
                >
                  {t.types[value]}
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="bp-mono bp-muted m-0 text-[13px]">
          {t.projectsPage.showing(visible.length, filtered.length)}
        </p>
      </section>

      {filtered.length === 0 ? (
        <p className="bp-mono bp-muted border-2 border-dashed border-border p-8 text-center text-sm" style={{ background: "var(--bp-bg)" }}>
          {t.projectsPage.none}
        </p>
      ) : (
        <ol aria-label={t.projectsPage.list} className="m-0 flex list-none flex-col gap-6 p-0">
          {visible.map((project, i) => {
            const part = projectPart(project.slug);
            const flip = i % 2 === 1;
            return (
              <li key={project.slug} className={`bp-panel flex flex-col-reverse ${flip ? "md:flex-row-reverse" : "md:flex-row"}`}>
                <div className="flex flex-1 flex-col justify-center gap-3.5 p-5 md:min-h-[380px] md:p-11">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="bp-label">{t.common.part(part)} · {t.types[project.type]}</span>
                    {project.featured && <span className="bp-label">★ {t.projectsPage.featured}</span>}
                  </div>
                  <h2 className="m-0 text-2xl font-bold leading-tight md:text-4xl md:tracking-[-0.01em]">
                    <Link
                      data-project-index={i}
                      to={`/project/${project.slug}`}
                      state={{ referrer: "projects" }}
                      className="bp-hover-link underline decoration-2 underline-offset-4"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="bp-muted m-0 max-w-[480px] text-[15px] leading-relaxed md:text-[17px]">{project.description}</p>
                  <ul aria-label={t.common.tags} className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                    {project.tags.slice(0, 4).map((tag) => (
                      <li key={tag} className="bp-chip">{tag}</li>
                    ))}
                  </ul>
                  <Link
                    to={`/project/${project.slug}`}
                    state={{ referrer: "projects" }}
                    className="bp-btn-secondary mt-2 self-start"
                  >
                    {t.common.readNotes} <span aria-hidden="true">→</span>
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                </div>
                <div
                  className={`bp-soft relative flex-1 border-b-2 border-border p-4 md:border-b-0 md:p-5 ${
                    flip ? "md:border-r-2" : "md:border-l-2"
                  } flex items-center`}
                >
                  <ProjectThumbnail project={project} part={part} decorative className="w-full" />
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <div ref={sentinel} aria-hidden="true" />

      {remaining > 0 ? (
        <div className="flex flex-col items-center gap-3 pt-8">
          <span className="bp-mono bp-muted text-[13px]">
            {t.projectsPage.remaining(remaining)}
          </span>
          <button type="button" onClick={loadMore} className="bp-btn-primary w-full md:w-auto md:px-8">
            {t.projectsPage.loadMore} <ChevronDown size={18} aria-hidden="true" />
          </button>
        </div>
      ) : (
        filtered.length > PAGE_SIZE && (
          <p className="bp-mono bp-muted m-0 pt-8 text-center text-[13px]">— {t.projectsPage.end} —</p>
        )
      )}
    </Layout>
  );
};

export default ProjectsPage;
