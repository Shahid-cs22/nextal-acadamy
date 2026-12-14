import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Globe, BarChart3 } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#111111]/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white border border-[#E8EAF0] shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-8 py-3.5 sm:py-4 glass-surface border-b border-[#E8EAF0]">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="rounded-full bg-[#111111] text-white px-3 py-1 text-xs font-semibold">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-[#7C3AED]">
                  {project.subCategory}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="h-9 w-9 rounded-full border border-[#E8EAF0] bg-white hover:bg-[#F8F9FC] flex items-center justify-center text-[#111111] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-6 sm:space-y-8">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111111]"
                >
                  {project.title}
                </h2>
                {project.summary ? (
                  <p className="mt-4 text-base leading-relaxed text-[#444444] text-justify">
                    {project.summary}
                  </p>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-[#666666] rounded-2xl bg-[#F8F9FC] border border-[#E8EAF0] p-4 text-justify">
                    Delivered under <strong>{project.subCategory}</strong> by Nextal Academy.
                  </p>
                )}
              </div>

              {/* Verified Metrics */}
              {project.metrics && project.metrics.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#777777] mb-3">
                    <BarChart3 className="w-4 h-4 text-[#7C3AED]" />
                    Verified Results &amp; Metrics
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-[#E8EAF0] bg-[#F8F9FC] p-4"
                      >
                        <p className="font-display text-2xl font-bold text-[#111111]">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs text-[#666666]">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights / Deliverables */}
              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#777777] mb-3">
                    Documented Deliverables &amp; Highlights
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {project.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 rounded-2xl border border-[#E8EAF0] bg-white p-4 text-sm text-[#333333] text-justify"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Contact / Brand Links from PDF */}
              {project.contactInfo && project.contactInfo.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#777777] mb-3">
                    <Globe className="w-4 h-4 text-[#7C3AED]" />
                    Referenced Brand Details
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.contactInfo.map((info) => (
                      <span
                        key={info}
                        className="rounded-full border border-[#E8EAF0] bg-[#F8F9FC] px-4 py-1.5 text-xs font-mono text-[#333333]"
                      >
                        {info}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Visual Screenshots from PDF */}
              {(project.gallery || project.image) && (
                <div className="space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                    Project Visuals
                  </h3>
                  <div className="grid gap-4">
                    {(project.gallery ?? (project.image ? [project.image] : [])).map(
                      (imgSrc, idx) => (
                        <div
                          key={`${imgSrc}-${idx}`}
                          className="overflow-hidden rounded-2xl border border-[#E8EAF0] bg-[#F8F9FC]"
                        >
                          <img
                            src={imgSrc}
                            alt={`${project.title} visual ${idx + 1}`}
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
