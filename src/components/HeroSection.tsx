import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import avatarImage from "../assets/avatar/Bruce_Ng_1.jpg";

const HeroSection = () => {
  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-10 pb-4 pt-7 md:flex-row md:items-center md:gap-14 md:pt-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-1 flex-col gap-5"
      >
        <span className="bp-label">Sheet 01 — Status: available for work</span>
        <h1 id="hero-title" className="m-0 text-[38px] font-bold leading-[1.06] tracking-[-0.01em] md:text-[58px]">
          I draw the plan,<br className="hidden md:block" /> then I build it —<br className="hidden md:block" /> and test every joint.
        </h1>
        <p className="bp-muted m-0 max-w-[540px] text-base leading-relaxed md:text-[17px]">
          Documents first, MVP second. Quality-focused developer for web, mobile, test automation and accessibility.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/projects" className="bp-btn-primary">
            View projects <span aria-hidden="true">→</span>
          </Link>
          <a href="#contact" className="bp-btn-secondary">
            Get in touch
          </a>
        </div>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="bp-panel relative m-0 w-full p-3 md:w-[320px] md:shrink-0 md:p-4"
      >
        <span aria-hidden="true" className="bp-corner -left-[7px] -top-[7px]" />
        <span aria-hidden="true" className="bp-corner -bottom-[7px] -right-[7px]" />
        <img
          src={avatarImage}
          alt="Portrait of Bruce Nguyen"
          width={320}
          height={340}
          className="block h-[360px] w-full object-cover object-top md:h-[340px]"
        />
        <figcaption aria-hidden="true" className="bp-mono bp-line-text mt-3 flex justify-between text-xs tracking-[0.08em]">
          <span>FIG. 1 — BUILDER</span>
          <span>SCALE 1:1</span>
        </figcaption>
      </motion.figure>
    </section>
  );
};

export default HeroSection;
