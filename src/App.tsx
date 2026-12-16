import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClientMarquee } from './components/ClientMarquee';
import { ManagersSection } from './components/ManagersSection';
import { ProcessSection } from './components/ProcessSection';
import { BentoPortfolioSection } from './components/BentoPortfolioSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { LeadershipImpactSection } from './components/LeadershipImpactSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AcademyProgramsSection } from './components/AcademyProgramsSection';
import { FaqSection } from './components/FaqSection';
import { FooterContactSection } from './components/FooterContactSection';
import { COMPANY_INFO, type PortfolioProject } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-[#7C3AED]/15 selection:text-[#7C3AED]">
      {/* Subtle Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] nextal-gradient-bg origin-left z-50"
      />

      {/* Minimalist Initial Loading Curtain */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-center gap-4"
          >
            <motion.img
              src="/assets/nextal-academy-logo.webp"
              alt={COMPANY_INFO.name}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="h-12 w-auto object-contain"
            />
            <p className="font-display text-sm font-semibold tracking-wide text-[#111111]">
              {COMPANY_INFO.name}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main>
        <HeroSection />
        <ManagersSection />
        <ClientMarquee />
        <ProcessSection />
        <BentoPortfolioSection onSelectProject={setSelectedProject} />
        <LeadershipImpactSection />
        <TestimonialsSection />
        <AcademyProgramsSection />
        <FaqSection />
      </main>

      <FooterContactSection />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
