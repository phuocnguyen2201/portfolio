import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ExternalLink, Globe, Play } from "lucide-react";
import ArchitectureFigure from "../components/ArchitectureFigure";
import Layout from "../components/Layout";
import ProjectThumbnail from "../components/ProjectThumbnail";
import { useLanguage } from "../context/useLanguage";
import { projectPart } from "../data/projects";
import { isYouTubeShortsUrl, toYouTubeEmbedUrl } from "../lib/youtube";

const ProjectDetailsPage = () => {
  const { t, projects } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const project = projects.find((p) => p.slug === slug);
  const referrer = (location.state as { referrer?: string } | null)?.referrer ?? "home";
  const back = referrer === "projects" ? { to: "/projects", label: t.header.projects } : { to: "/#projects", label: t.header.home };

  const introVideoEmbedUrl = project?.introVideoUrl ? toYouTubeEmbedUrl(project.introVideoUrl) : null;
  // Shorts are vertical; everything else gets the usual widescreen frame.
  const introVideoIsVertical = project?.introVideoUrl ? isYouTubeShortsUrl(project.introVideoUrl) : false;
  // The YouTube player loads only after a click: its markup fails axe rules we can't fix, and it sets cookies.
  const [playingSlug, setPlayingSlug] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // SEO wants titles of 60 characters or fewer; long project names drop the suffix.
  const fullTitle = project ? `${project.title} | Bruce Nguyen` : t.meta.projectNotFound;
  const pageTitle = fullTitle.length <= 60 ? fullTitle : project?.title.slice(0, 60);
  useEffect(() => {
    if (pageTitle) document.title = pageTitle;
  }, [pageTitle]);

  if (!project) {
    return (
      <Layout>
        <section className="flex flex-col items-start gap-5 py-16">
          <span className="bp-label">{t.project.notFoundLabel}</span>
          <h1 className="m-0 text-4xl font-bold md:text-5xl">{t.project.notFoundTitle}</h1>
          <p className="bp-muted m-0 text-lg">{t.project.notFoundText}</p>
          <Link to="/projects" className="bp-btn-primary">
            {t.common.seeAllProjects} <span aria-hidden="true">→</span>
          </Link>
        </section>
      </Layout>
    );
  }

  const part = projectPart(project.slug);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const features = project.tags.slice(0, 7);
  // Architecture and build log are optional, so the last section's number depends on them.
  const accessNumber = `0${4 + (project.architecture ? 1 : 0) + (project.journey.length > 0 ? 1 : 0)}`;

  return (
    <Layout>
      <nav aria-label={t.project.breadcrumb} className="bp-mono pt-6 text-[13px] md:pt-8">
        <ol className="bp-muted m-0 flex list-none items-center gap-2 p-0">
          <li>
            <Link to={back.to} className="bp-hover-link bp-line-text inline-block py-3 underline underline-offset-4">
              {back.label}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>

      <section className="bp-panel mb-6 mt-2 grid gap-4 p-5 md:grid-cols-12 md:items-end md:gap-6 md:p-8">
        <div className="flex flex-col gap-4 md:col-span-8">
          <span className="bp-label">{t.common.part(part)} · {t.types[project.type]}</span>
          <h1 className="m-0 text-[44px] font-bold leading-none tracking-[-0.02em] md:text-[64px]">{project.title}</h1>
          <p className="bp-muted m-0 text-base leading-relaxed md:text-[19px]">{project.description}</p>
        </div>
        <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="bp-btn-primary w-full md:w-auto">
            {t.project.github} <ExternalLink size={16} aria-hidden="true" />
            <span className="sr-only"> {t.common.opensInNewTab}</span>
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="bp-btn-secondary w-full md:w-auto">
              <Globe size={16} aria-hidden="true" /> {project.liveLabel ?? t.project.liveDemo}
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
          )}
        </div>
      </section>

      {/* Media: intro video when there is one, otherwise the cover image or blueprint placeholder. */}
      {introVideoEmbedUrl ? (
        <section aria-labelledby="video-title" className="bp-panel p-4 md:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="video-title" className="m-0 flex items-center gap-2 text-xl font-bold md:text-2xl">
              <Play size={20} aria-hidden="true" className="bp-line-text" /> {t.project.video}
            </h2>
            <a href={project.introVideoUrl} target="_blank" rel="noreferrer" className="bp-link">
              {t.project.youtube} <span aria-hidden="true">↗</span>
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
          </div>
          <div className={`mx-auto w-full ${introVideoIsVertical ? "max-w-[340px]" : ""}`}>
            <div className={`relative border-2 border-border ${introVideoIsVertical ? "aspect-[9/16]" : "aspect-video"}`}>
              {playingSlug === slug ? (
                <iframe
                  src={`${introVideoEmbedUrl}?autoplay=1`}
                  title={t.project.videoTitle(project.title)}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setPlayingSlug(slug ?? null)} className="group absolute inset-0 h-full w-full">
                  <img
                    src={`https://i.ytimg.com/vi/${introVideoEmbedUrl.split("/").pop()}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="flex h-16 w-16 items-center justify-center border-2 border-border group-hover:![background:var(--bp-bg)] group-hover:![color:var(--bp-line)]"
                      style={{ background: "var(--bp-line)", color: "var(--bp-on-line)" }}
                    >
                      <Play size={28} aria-hidden="true" />
                      <span className="sr-only">{t.project.playVideo(project.title)}</span>
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="bp-panel p-4 md:p-6">
          <ProjectThumbnail project={project} part={part} />
        </div>
      )}

      <section className="mt-6 grid gap-6 md:grid-cols-12 md:gap-6">
        <div className="bp-panel flex flex-col gap-3.5 p-5 md:col-span-7 md:p-8">
          <span className="bp-label">01 — {t.project.overviewLabel}</span>
          <h2 className="m-0 text-[28px] font-bold md:text-[32px]">{t.project.overview}</h2>
          <p className="m-0 text-base leading-[1.7] md:text-[17px]">{project.details}</p>
          {project.story && (
            <>
              <h2 className="m-0 mt-6 text-[28px] font-bold md:text-[32px]">{t.project.story}</h2>
              <p className="m-0 text-base leading-[1.7] md:text-[17px]">{project.story}</p>
            </>
          )}
        </div>
        <aside aria-labelledby="features-title" className="bp-panel self-start p-5 md:col-span-5 md:p-6">
          <h2 id="features-title" className="bp-label m-0 font-normal">02 — {t.project.features}</h2>
          <ul className="m-0 mt-3 list-none p-0">
            {features.map((tag, i) => (
              <li key={tag} className="flex gap-3 border-b border-dashed border-border py-2.5 text-[15px] md:text-base">
                <span className="bp-mono bp-line-text pt-0.5 text-xs md:text-[13px]">F{String(i + 1).padStart(2, "0")}</span>
                {tag}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section aria-labelledby="stack-title" className="bp-panel mt-6 flex flex-col gap-3.5 p-5 md:p-8">
        <span className="bp-label">03 — {t.project.stackLabel}</span>
        <h2 id="stack-title" className="m-0 text-[28px] font-bold md:text-[32px]">{t.project.stack}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {project.techStack.map((tech) => (
            <li key={tech} className="bp-chip">{tech}</li>
          ))}
        </ul>
      </section>

      {project.architecture && <ArchitectureFigure diagram={project.architecture} label={`04 — ${t.project.architecture}`} />}

      {project.journey.length > 0 && (
        <section aria-labelledby="journey-title" className="bp-panel mt-6 flex flex-col gap-3.5 p-5 md:p-8">
          <span className="bp-label">{project.architecture ? "05" : "04"} — {t.project.journeyLabel}</span>
          <h2 id="journey-title" className="m-0 mb-3 text-[28px] font-bold md:text-[32px]">{t.project.journey}</h2>
          <ol className="m-0 ml-5 list-none border-l-2 border-dashed border-border p-0 md:ml-[22px]">
            {project.journey.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-3.5 pb-6 md:grid-cols-[44px_minmax(0,1fr)] md:gap-x-5 md:pb-7">
                <span
                  aria-hidden="true"
                  className="bp-mono bp-line-text -ml-[21px] flex h-10 w-10 items-center justify-center border-2 border-border text-[13px] font-medium md:-ml-[23px] md:h-11 md:w-11 md:text-sm"
                  style={{ background: "var(--bp-bg)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1.5 pt-1.5 md:pt-2">
                  <h3 className="m-0 text-lg font-bold leading-snug md:text-xl">
                    {step.url ? (
                      <a href={step.url} target="_blank" rel="noreferrer" className="bp-hover-link bp-line-text underline underline-offset-4">
                        {step.title}
                        <span className="sr-only"> {t.common.opensInNewTab}</span>
                      </a>
                    ) : (
                      step.title
                    )}
                  </h3>
                  <p className="bp-muted m-0 text-[15px] leading-relaxed md:text-base">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          {project.journeyDocUrl && (
            <a href={project.journeyDocUrl} target="_blank" rel="noreferrer" className="bp-link self-start">
              {t.project.journeyMore} <span aria-hidden="true">↗</span>
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
          )}
        </section>
      )}

      <section aria-labelledby="access-title" className="bp-panel mt-6 flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex flex-col gap-2">
          <span className="bp-label">{accessNumber} — {t.project.accessLabel}</span>
          <h2 id="access-title" className="m-0 text-2xl font-bold md:text-[26px]">{t.project.access}</h2>
        </div>
        <div className="flex flex-col gap-3 md:flex-row">
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="bp-btn-primary">
            {t.project.source} <ExternalLink size={16} aria-hidden="true" />
            <span className="sr-only"> {t.common.opensInNewTab}</span>
          </a>
          {next && next.slug !== project.slug && (
            <Link to={`/project/${next.slug}`} state={{ referrer }} className="bp-btn-secondary">
              {t.project.next(next.title)} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetailsPage;
