import { useLanguage } from "../context/useLanguage";
import SectionHeading from "./SectionHeading";

const certificates = [
  {
    title: "AWS Academy Graduate - Cloud Operations",
    issuer: "Amazon Web Services",
    year: "2025",
    url: "https://www.credly.com/badges/5e88b618-b91f-4e99-bc84-8b4ed76d898f/linked_in_profile",
  },
  {
    title: "AWS Academy Graduate - Cloud Foundations",
    issuer: "Amazon Web Services",
    year: "2025",
    url: "https://www.credly.com/badges/302a6de6-3e4f-4657-a736-be8e1edc5140/linked_in_profile",
  },
  {
    title: "ISTQB® Certified Tester - Foundation Level",
    issuer: "iSQI",
    year: "2022",
    url: "https://zertdb.isqi.org/en/download/index/token/7-5aLL75X-i_yE41-x1-",
  },
  {
    title: "Elements of Cloud and Cybersecurity",
    issuer: "Kajaanin Ammattikorkeakoulu",
    year: "2023",
    url: "https://openbadgefactory.com/v1/assertion/410e5da47fc3c88e6711d745e010dec5e73c7fee",
  },
  {
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2024",
    url: "https://1drv.ms/b/c/9fc74dfd7527badf/IQAFg2eEJbKwR6xsMv7lX-D5Aei0ukBgO9-swhfqzqPwnWU?e=i4OoGL",
  },
];

const CertificatesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="certificates" aria-labelledby="certificates-title">
      <SectionHeading id="certificates-title" label={t.certificates.label} title={t.certificates.title} />
      <ul className="bp-panel m-0 list-none p-0">
        {certificates.map((cert, i) => (
          <li
            key={cert.title}
            className={`grid gap-1 px-4 py-3.5 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,320px)_64px] md:items-center md:gap-4 md:px-5 md:py-4 ${
              i < certificates.length - 1 ? "border-b-[1.5px] border-border" : ""
            }`}
          >
            <span className="bp-mono bp-line-text text-xs md:text-[13px]">C-{String(i + 1).padStart(2, "0")}</span>
            <a href={cert.url} target="_blank" rel="noreferrer" className="bp-hover-link bp-ink self-start text-base font-bold leading-snug underline underline-offset-4 md:text-lg">
              <span lang="en">{cert.title}</span>
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
            <span className="bp-muted text-sm md:text-right md:text-[15px]">{cert.issuer}</span>
            <span className="bp-mono bp-muted text-xs md:text-right md:text-[13px]">{cert.year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CertificatesSection;
