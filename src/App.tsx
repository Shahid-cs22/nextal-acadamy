import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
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
  const [loadProgress, setLoadProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    let frameId = 0;
    const duration = 600;
    const start = performance.now();

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setLoadProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    const timer = setTimeout(() => setIsLoading(false), 680);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      e.preventDefault();

      if (hash === '#hero') {
        lenis.scrollTo(0, { duration: 1.4 });
        return;
      }

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      const navOffset = window.innerWidth < 640 ? 64 : 88;
      const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
      lenis.resize();
      lenis.scrollTo(targetY, { duration: 1.4 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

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
              src="/assets/nextal-loading-logo.png"
              alt={COMPANY_INFO.name}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="h-14 w-14 object-contain"
            />
            <p className="font-display text-sm font-semibold tracking-wide text-[#111111]">
              {COMPANY_INFO.name}
            </p>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#7C3AED]">
              {loadProgress}%
            </span>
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
