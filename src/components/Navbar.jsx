import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Grid2X2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationLinks, socialLinks } from '../data/siteContent';
import useActiveSection from '../hooks/useActiveSection';
import useScrollThreshold from '../hooks/useScrollThreshold';
import AnimatedButton from './AnimatedButton';

function Navbar() {
  const location = useLocation();
  const hasScrolled = useScrollThreshold(32);
  const [isOpen, setIsOpen] = useState(false);
  const sectionIds = useMemo(() => navigationLinks.map((link) => link.id), []);
  const activeSectionId = useActiveSection(sectionIds);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 py-4 md:py-5">
        <div className="section-shell flex items-start justify-between gap-4">
          <div
            className={`pointer-events-auto inline-flex items-center gap-4 rounded-full border px-4 py-3 backdrop-blur-2xl transition duration-500 md:px-5 ${
              hasScrolled ? 'border-white/12 bg-black/58 shadow-glow' : 'border-white/8 bg-black/28'
            }`}
          >
            <Link to="/" className="font-display text-[1.65rem] leading-none tracking-[-0.08em] text-ivory">
              YANIS
            </Link>
            <div className="hidden h-5 w-px bg-white/12 md:block" />
            <div className="hidden md:block">
              <p className="text-[10px] uppercase tracking-fluid text-white/38">Interactive personal campaign</p>
              <p className="mt-1 text-sm text-white/66">Junior Full Stack Developer / Swing Trader</p>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-3">
            <AnimatedButton to="/#contact" variant="secondary" className="hidden md:inline-flex">
              Hire Me
            </AnimatedButton>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className={`inline-flex items-center gap-3 rounded-full border px-4 py-3 text-[11px] font-semibold uppercase tracking-fluid transition md:px-5 ${
                isOpen || hasScrolled
                  ? 'border-white/12 bg-black/58 text-ivory shadow-glow'
                  : 'border-white/8 bg-black/28 text-white/78'
              }`}
              aria-label="Toggle navigation overlay"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Grid2X2 className="h-4 w-4" />}
              {isOpen ? 'Close' : 'Index'}
            </button>
          </div>
        </div>
      </header>

      <nav className="pointer-events-none fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-1.5rem)] max-w-[680px] -translate-x-1/2 justify-center xl:hidden">
        <div className="pointer-events-auto flex w-full items-center justify-between gap-1 rounded-full border border-white/10 bg-black/58 p-2 shadow-glow backdrop-blur-2xl">
          {navigationLinks.map((item) => {
            const isActive = activeSectionId === item.id;

            return (
              <Link
                key={item.id}
                to={item.href}
                className={`min-w-0 rounded-full px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-fluid transition ${
                  isActive ? 'bg-ivory text-ink' : 'text-white/54 hover:text-ivory'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <nav className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <div className="pointer-events-auto rounded-[30px] border border-white/10 bg-black/50 p-3 shadow-glow backdrop-blur-2xl">
          <div className="space-y-2">
            {navigationLinks.map((item) => {
              const isActive = activeSectionId === item.id;

              return (
                <Link
                  key={item.id}
                  to={item.href}
                  className={`flex items-center gap-4 rounded-[22px] px-4 py-3 transition ${
                    isActive ? 'bg-ivory text-ink' : 'text-white/60 hover:bg-white/[0.05] hover:text-ivory'
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-fluid">{item.number}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em]">{item.label}</p>
                    <p className={`mt-1 text-[11px] ${isActive ? 'text-ink/70' : 'text-white/38'}`}>{item.note}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="fixed inset-0 z-[60] overflow-y-auto bg-[rgba(4,4,4,0.94)] backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
          >
            <div className="section-shell flex min-h-screen flex-col justify-between pb-10 pt-28 md:pb-14 md:pt-32">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(118,132,156,0.26),_transparent_28%),radial-gradient(circle_at_85%_22%,_rgba(255,255,255,0.08),_transparent_20%)]" />
              <div className="pointer-events-none absolute inset-0 bg-noise opacity-10" />

              <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                <div className="space-y-4">
                  <span className="eyebrow">Navigation Index</span>
                  <div className="space-y-3">
                    {navigationLinks.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 18 }}
                        transition={{ duration: 0.45, delay: index * 0.05 }}
                      >
                        <Link
                          to={item.href}
                          className="group flex items-end justify-between gap-5 rounded-[26px] border border-white/8 bg-white/[0.03] px-5 py-5 transition hover:bg-white/[0.06]"
                        >
                          <div>
                            <p className="text-[10px] uppercase tracking-fluid text-white/28">{item.number}</p>
                            <p className="mt-3 font-display text-[clamp(2.4rem,7vw,4.8rem)] leading-[0.86] tracking-[-0.08em] text-ivory">
                              {item.label}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="max-w-[220px] text-sm leading-6 text-white/56">{item.note}</p>
                            <div className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-fluid text-white/42 transition group-hover:text-ivory">
                              Open
                              <ArrowUpRight className="h-4 w-4" />
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="luxe-panel relative overflow-hidden p-6 md:p-8"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                >
                  <div className="absolute -right-10 top-4 font-display text-[clamp(4rem,10vw,8rem)] tracking-[-0.08em] text-white/[0.05]">
                    YANIS
                  </div>
                  <span className="eyebrow">Profile Notes</span>
                  <h2 className="mt-5 max-w-[420px] font-display text-[clamp(2.5rem,6vw,4.8rem)] leading-[0.9] tracking-[-0.08em] text-ivory">
                    Luxury interactive personal campaign.
                  </h2>
                  <p className="mt-5 max-w-[460px] text-sm leading-7 text-white/60 md:text-base">
                    The navigation is designed like a premium index page. Move through sections as if each one were a campaign chapter rather than a standard portfolio block.
                  </p>

                  <div className="mt-8 grid gap-4">
                    {socialLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="rounded-[22px] border border-white/10 bg-black/22 px-5 py-4 text-sm text-white/62 transition hover:border-white/16 hover:bg-white/[0.06] hover:text-ivory"
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-fluid text-white/34">{item.label}</span>
                        <p className="mt-2 text-base font-semibold text-inherit">{item.shortLabel}</p>
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="relative mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] uppercase tracking-fluid text-white/30 md:flex-row md:items-center md:justify-between">
                <span>Yanis / Junior Full Stack Developer / Swing Trader</span>
                <span>Built as a promotional digital identity</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
