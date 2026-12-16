import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Globe, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#project' },
  { label: 'Achievements', href: '#achievement' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#111111] text-white border-b border-white/10">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 h-16 sm:h-[88px] flex items-center justify-between gap-6">
        {/* Left white transparent logo */}
        <a href="#hero" className="flex items-center group">
          <img
            src="/assets/nextal-academy-logo-white.png"
            alt="Nextal Academy"
            className="h-7 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </a>

        {/* Center-right lowercase horizontal nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[17px] font-light tracking-wide text-white hover:text-[#C084FC] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Far-right subtle contact icons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            aria-label={`Email ${COMPANY_INFO.email}`}
            title={COMPANY_INFO.email}
            className="text-white/90 hover:text-[#EC4899] transition-colors"
          >
            <Mail className="w-[18px] h-[18px]" />
          </a>
          <a
            href={COMPANY_INFO.website}
            target="_blank"
            rel="noreferrer"
            aria-label={COMPANY_INFO.websiteDisplay}
            title={COMPANY_INFO.websiteDisplay}
            className="text-white/90 hover:text-[#C084FC] transition-colors"
          >
            <Globe className="w-[18px] h-[18px]" />
          </a>
          <a
            href={COMPANY_INFO.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="text-white/90 hover:text-[#EC4899] transition-colors"
          >
            <Instagram className="w-[18px] h-[18px]" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/10 bg-[#111111] overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 min-h-[44px] flex items-center text-base font-light text-white hover:text-[#C084FC]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 px-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-xs text-[#9CA3AF] hover:text-white py-1.5"
                >
                  {COMPANY_INFO.email}
                </a>
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#9CA3AF] hover:text-white py-1.5"
                >
                  {COMPANY_INFO.websiteDisplay}
                </a>
                <a
                  href={COMPANY_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#9CA3AF] hover:text-white py-1.5"
                >
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
