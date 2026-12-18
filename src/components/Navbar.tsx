import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#project' },
  { label: 'Achievements', href: '#achievement' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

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
              className="group relative py-1 text-[17px] font-light tracking-wide text-white hover:text-[#C084FC] transition-colors"
            >
              {item.label}
              <span className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full nextal-gradient-bg transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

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
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.aside
              key="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed top-0 right-0 bottom-0 z-50 w-[280px] max-w-[82vw] bg-[#111111] text-white border-l border-white/10 shadow-2xl flex flex-col"
            >
              <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between">
                <a
                  href="#hero"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center"
                >
                  <img
                    src="/assets/nextal-academy-logo-white.png"
                    alt="Nextal Academy"
                    className="h-7 w-auto object-contain"
                  />
                </a>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 px-4 py-5 flex flex-col gap-1 overflow-y-auto">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 min-h-[48px] flex items-center justify-between rounded-lg text-base font-light text-white hover:bg-white/5 hover:text-[#C084FC] transition-colors"
                  >
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>

              <div className="px-5 py-4 border-t border-white/10">
                <div className="h-[2px] w-12 rounded-full nextal-gradient-bg mb-2.5" />
                <p className="text-xs text-white/50">Nextal Academy</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
