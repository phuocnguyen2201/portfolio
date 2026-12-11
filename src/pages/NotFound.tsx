import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page not found | Bruce Nguyen";
  }, []);

  return (
    <Layout>
      <section className="flex flex-col items-start gap-5 py-16 md:py-24">
        <span className="bp-label">Error 404 — Drawing not found</span>
        <h1 className="bp-line-text m-0 text-[96px] font-bold leading-[0.9] tracking-[-0.03em] md:text-[140px]">
          404
          <span className="sr-only"> — page not found</span>
        </h1>
        <p className="m-0 max-w-[620px] text-lg leading-normal md:text-[22px]">
          This sheet isn't in the set. It may have been moved, renamed, or never drawn.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link to="/" className="bp-btn-primary">
            Back to home <span aria-hidden="true">→</span>
          </Link>
          <Link to="/projects" className="bp-btn-secondary">
            See all projects
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
