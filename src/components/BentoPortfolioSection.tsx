import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Search,
  X,
  Smartphone,
  Cpu,
  Globe,
  Palette,
  BarChart3,
  Layers,
} from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { SectionDivider } from './SectionDivider';

type FilterTab = 'All Projects' | ProjectCategory;

const FILTER_TABS: FilterTab[] = [
  'All Projects',
  'Apps',
  'Software',
  'Websites',
  'Web Applications',
  'Design',
  'Other',
];

function getCategoryIcon(category: ProjectCategory) {
  switch (category) {
    case 'Apps':
      return Smartphone;
    case 'Software':
      return Cpu;
    case 'Websites':
    case 'Web Applications':
      return Globe;
    case 'Design':
      return Palette;
    case 'Other':
      return BarChart3;
    default:
      return Layers;
  }
}

interface BentoPortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function BentoPortfolioSection({ onSelectProject }: BentoPortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_PROJECTS.filter((item) => {
      const matchesCategory =
        activeFilter === 'All Projects' || item.category === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.category,
        item.subCategory,
        item.summary ?? '',
        ...(item.highlights ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery]);

  const richShowcaseProjects = useMemo(
    () => filteredProjects.filter((p) => Boolean(p.image || p.summary || p.metrics)),
    [filteredProjects]
  );

  const catalogProjects = useMemo(
    () => filteredProjects.filter((p) => !p.image && !p.summary && !p.metrics),
    [filteredProjects]
  );

  return (
    <section
      id="project"
      className="py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EAEAEA] scroll-mt-16 sm:scroll-mt-[88px]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionDivider label="SOME OF OUR LATEST WORK" />

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`relative px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#757575] hover:text-[#111111] bg-white border border-[#EAEAEA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-md bg-[#111111]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#757575] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="portfolio-search"
                name="portfolio-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                aria-label="Search portfolio projects"
                className="w-full rounded-md border border-[#EAEAEA] bg-white pl-10 pr-9 py-2 text-sm text-[#333333] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#333333] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#757575] hover:text-[#111111]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <span className="text-xs font-mono text-[#757575] whitespace-nowrap">
              {filteredProjects.length} items
            </span>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-12 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <p className="font-display text-lg font-semibold text-[#333333]">
              No matching projects found
            </p>
            <p className="mt-1.5 text-sm text-[#757575]">
              Try clearing your search query or switching back to All Projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All Projects');
                setSearchQuery('');
              }}
              className="mt-4 rounded-md bg-[#111111] text-white px-4 py-2 text-xs font-semibold hover:bg-[#333333] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Adham Dannaway-inspired 3-Column Framed White Cards */}
        {richShowcaseProjects.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {richShowcaseProjects.map((project, idx) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.2) }}
                  onClick={() => onSelectProject(project)}
                  className="group cursor-pointer rounded-lg border border-[#EAEAEA] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(0,0,0,0.1)] transition-all duration-200 overflow-hidden flex flex-col justify-between"
                >
                  {/* Top ~65% framed preview */}
                  {project.image && (
                    <div className="relative h-52 bg-[#F5F6F8] p-3 border-b border-[#F0F0F0] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top rounded-sm transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  {/* Minimalist Card Footer: Title + 1-line category/metric */}
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-[17px] font-semibold text-[#333333] group-hover:text-[#111111] truncate">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#757575] truncate">
                        {project.subCategory}
                        {project.metrics?.[0]
                          ? ` · ${project.metrics[0].value} ${project.metrics[0].label}`
                          : ''}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#111111] shrink-0 transition-colors" />
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Directory Cards for App Works / Software Works / Website Works (Pages 3-5) */}
        {catalogProjects.length > 0 && (
          <div className={richShowcaseProjects.length > 0 ? 'mt-16' : ''}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display text-xl font-bold text-[#333333]">
                  Software, App &amp; Web Delivery Index
                </h3>
                <p className="text-xs sm:text-sm text-[#757575] mt-0.5 text-justify">
                  Delivered mobile applications, enterprise software, and web platforms.
                </p>
              </div>
              <span className="text-xs font-mono text-[#757575]">
                {catalogProjects.length} Listed Projects
              </span>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4"
            >
              <AnimatePresence mode="popLayout">
                {catalogProjects.map((item) => {
                  const Icon = getCategoryIcon(item.category);
                  return (
                    <motion.button
                      layout
                      type="button"
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.22 }}
                      onClick={() => onSelectProject(item)}
                      className="text-left group rounded-lg border border-[#EAEAEA] bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(0,0,0,0.08)] transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#757575] mb-1">
                          <Icon className="w-3 h-3" />
                          <span>{item.category}</span>
                        </div>
                        <h4 className="font-display text-sm font-semibold text-[#333333] group-hover:text-[#111111] truncate">
                          {item.title}
                        </h4>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#111111] shrink-0" />
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
