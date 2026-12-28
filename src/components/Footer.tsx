import { useLanguage } from "../context/useLanguage";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bp-container mt-auto">
      <div className="grid gap-8 border-t-2 border-border py-10 md:grid-cols-12 md:py-12">
        <div className="flex flex-col gap-3 md:col-span-7">
          <span className="bp-label">{t.footer.label}</span>
          <h2 className="m-0 text-[28px] font-bold leading-tight md:text-4xl">{t.footer.title}</h2>
          <a href="mailto:phuocnguyen2201@gmail.com" className="bp-link self-start text-[15px] md:text-lg">
            phuocnguyen2201@gmail.com
          </a>
        </div>
        <div className="flex flex-col gap-1 md:col-span-4 md:col-start-9">
          <nav aria-label={t.footer.social} className="bp-mono flex gap-6 text-sm md:flex-col md:gap-1">
            <a href="https://github.com/phuocnguyen2201" className="bp-hover-link bp-ink self-start py-2.5 underline underline-offset-4">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/phuocnguyen2201/" className="bp-hover-link bp-ink self-start py-2.5 underline underline-offset-4">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </nav>
          <p className="bp-mono bp-muted m-0 pt-2 text-xs">
            © {new Date().getFullYear()} BRUCE NG — {t.footer.credit}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
