import { ArrowUpRight, Github, Instagram, Mail } from 'lucide-react';
import { footerContent, socialLinks } from '../data/siteContent';

const iconMap = {
  github: Github,
  instagram: Instagram,
  mail: Mail,
};

function Footer() {
  return (
    <footer className="pb-10 pt-6 md:pb-12">
      <div className="section-shell">
        <div className="luxe-panel relative overflow-hidden p-6 md:p-8 lg:p-10">
          <img
            src={footerContent.atmosphereSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-full w-full object-cover opacity-16 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.92),rgba(5,5,5,0.82)_44%,rgba(5,5,5,0.96))]" />
          <div className="absolute -left-10 top-6 font-display text-[clamp(5rem,16vw,12rem)] leading-none tracking-[-0.1em] text-white/[0.04]">
            YANIS
          </div>

          <div className="relative grid gap-10 xl:grid-cols-[1fr_0.72fr]">
            <div>
              <p className="eyebrow">Final Frame</p>
              <p className="mt-6 font-display text-[clamp(4rem,14vw,9rem)] leading-[0.82] tracking-[-0.09em] text-ivory">
                YANIS
              </p>
              <p className="mt-4 max-w-[620px] text-base leading-8 text-white/60 md:text-lg">
                {footerContent.label}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {footerContent.mantra.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/54"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <div className="surface-panel p-5">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Identity</p>
                  <p className="mt-4 text-base font-semibold text-ivory">Young profile, serious visual language.</p>
                </div>
                <div className="surface-panel p-5">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Standard</p>
                  <p className="mt-4 text-base font-semibold text-ivory">Clean builds with premium pacing.</p>
                </div>
                <div className="surface-panel p-5">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Mindset</p>
                  <p className="mt-4 text-base font-semibold text-ivory">Discipline, patience and ambition.</p>
                </div>
              </div>
            </div>

            <div className="xl:pr-[8%]">
              <div className="rounded-[30px] border border-white/10 bg-black/24 p-5 backdrop-blur-2xl">
                <p className="text-[10px] uppercase tracking-fluid text-white/34">Connect</p>
                <div className="mt-5 space-y-3">
                  {socialLinks.map((item) => {
                    const Icon = iconMap[item.icon];
                    const isHttpLink = item.href.startsWith('http');

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={isHttpLink ? '_blank' : undefined}
                        rel={isHttpLink ? 'noreferrer' : undefined}
                        className="group flex items-center justify-between rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-4 transition hover:bg-white/[0.08]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-black/24">
                            <Icon className="h-4 w-4 text-ivory" />
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-fluid text-white/34">{item.label}</p>
                            <p className="mt-1 text-sm font-semibold text-white/72">{item.shortLabel}</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-white/44 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />
                      </a>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-[11px] font-semibold uppercase tracking-fluid text-white/60 transition hover:bg-white/[0.08] hover:text-ivory"
                >
                  Back To Top
                  <ArrowUpRight className="h-4 w-4 -rotate-45" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative mt-8 flex flex-col gap-3 border-t border-white/10 pt-4 text-[10px] uppercase tracking-fluid text-white/30 md:flex-row md:items-center md:justify-between">
            <span>{footerContent.note}</span>
            <span>(c) 2026 Yanis. Personal brand portfolio.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
