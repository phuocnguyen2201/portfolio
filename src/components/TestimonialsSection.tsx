import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    name: "Kris Barnes",
    role: "Senior Technical Project Manager, Protiviti",
    text: `Over the long duration of this
project, he consistently stepped up to the challenge, both on QA and on content entry. He
excelled in both roles, often going above and beyond what was asked or expected, learning and
responding quickly to feedback, and proactively taking on additional tickets and tasks that he
knew were needed in order for the team to be successful. He also led a large FPT team very
successfully. I can confidently say that without his leadership, resilient dedication, team
mentality, and extreme ownership of not only tasks but entire workstreams, that this project
would not have been as successful.`,
  }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title">
      <SectionHeading id="testimonials-title" label="Sheet 04 — Field report" title="What people say" />
      <div className="flex flex-col gap-6">
        {testimonials.map((t) => (
          <figure key={t.name} className="bp-panel m-0 grid gap-3.5 p-5 md:grid-cols-[64px_minmax(0,1fr)] md:gap-x-6 md:p-10">
            <span aria-hidden="true" className="bp-line-text text-[56px] font-bold leading-[0.6] md:text-[72px] md:leading-[0.8]">
              “
            </span>
            <div className="flex flex-col gap-5">
              <blockquote className="m-0 text-[17px] leading-relaxed md:text-xl">{t.text.replace(/\s+/g, " ")}</blockquote>
              <figcaption className="bp-mono bp-muted text-[13px] leading-normal md:text-sm">
                <strong className="bp-ink">{t.name}</strong>
                <span className="hidden md:inline"> — </span>
                <br className="md:hidden" />
                {t.role}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
