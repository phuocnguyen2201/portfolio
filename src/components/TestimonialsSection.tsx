import { useLanguage } from "../context/useLanguage";
import SectionHeading from "./SectionHeading";

const testimonials = [
  // `quote` names the text in src/i18n/locales, so each language has its own version.
  { name: "Kris Barnes", role: "Senior Technical Project Manager, Protiviti", quote: "krisBarnes" },
] as const;

const TestimonialsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="testimonials" aria-labelledby="testimonials-title">
      <SectionHeading id="testimonials-title" label={t.testimonials.label} title={t.testimonials.title} />
      <div className="flex flex-col gap-6">
        {testimonials.map((item) => (
          <figure key={item.name} className="bp-panel m-0 grid gap-3.5 p-5 md:grid-cols-[64px_minmax(0,1fr)] md:gap-x-6 md:p-10">
            <span aria-hidden="true" className="bp-line-text text-[56px] font-bold leading-[0.6] md:text-[72px] md:leading-[0.8]">
              “
            </span>
            <div className="flex flex-col gap-5">
              <blockquote className="m-0 text-[17px] leading-relaxed md:text-xl">{t.testimonials[item.quote]}</blockquote>
              <figcaption className="bp-mono bp-muted text-[13px] leading-normal md:text-sm">
                <strong className="bp-ink">{item.name}</strong>
                <span className="hidden md:inline"> — </span>
                <br className="md:hidden" />
                <span lang="en">{item.role}</span>
                {t.testimonials.translatedNote && <span className="mt-1 block">({t.testimonials.translatedNote})</span>}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
