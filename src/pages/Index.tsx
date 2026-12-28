import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import Layout from "../components/Layout";
import HeroSection from "../components/HeroSection";
import ProjectsSection from "../components/ProjectsSection";
import CertificatesSection from "../components/CertificatesSection";
import TestimonialsSection from "../components/TestimonialsSection";

const Index = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.home;
  }, [t]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait for the entrance animation before scrolling to an anchor like /#projects.
    const timer = window.setTimeout(() => {
      document.querySelector(location.hash)?.scrollIntoView({ block: "start" });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <Layout>
      <HeroSection />
      <ProjectsSection />
      <CertificatesSection />
      <TestimonialsSection />
    </Layout>
  );
};

export default Index;
