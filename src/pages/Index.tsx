import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import HeroSection from "../components/HeroSection";
import ProjectsSection from "../components/ProjectsSection";
import CertificatesSection from "../components/CertificatesSection";
import TestimonialsSection from "../components/TestimonialsSection";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Bruce Nguyen — The Builder";
  }, []);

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
