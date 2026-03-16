import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectPreview from '../components/ProjectPreview';
import Reveal from '../components/Reveal';
import { projects } from '../data/siteContent';

function ProjectsSection() {
  const railRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const updateProgress = () => {
    const railElement = railRef.current;

    if (!railElement) {
      return;
    }

    const maxScrollLeft = railElement.scrollWidth - railElement.clientWidth;
    const nextProgress = maxScrollLeft > 0 ? railElement.scrollLeft / maxScrollLeft : 0;
    setProgress(nextProgress);
  };

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);

    return () => window.removeEventListener('resize', updateProgress);
  }, []);

  const scrollRail = (direction) => {
    const railElement = railRef.current;

    if (!railElement) {
      return;
    }

    railElement.scrollBy({
      left: railElement.clientWidth * direction * 0.82,
      behavior: 'smooth',
    });
  };

  return (
    <section id="work" className="relative overflow-hidden pt-20 md:pt-24 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.06),transparent_20%),radial-gradient(circle_at_76%_42%,rgba(112,124,147,0.16),transparent_22%)]" />

      <div className="section-shell">
        <Reveal>
          <div className="max-w-[820px]">
            <span className="eyebrow">Selected Work</span>
            <h2 className="mt-5 font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.9] tracking-[-0.08em] text-ivory">
              A horizontal project rail that stays smooth and controlled.
            </h2>
            <p className="mt-5 max-w-[720px] text-sm leading-7 text-white/60 md:text-base">
              I replaced the pinned scroll section with a cleaner horizontal showcase. It keeps the premium editorial feeling while fixing the roughness and preserving smooth vertical page scrolling.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ivory transition hover:-translate-y-0.5 hover:bg-white/[0.08]"
                aria-label="Scroll projects left"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ivory transition hover:-translate-y-0.5 hover:bg-white/[0.08]"
                aria-label="Scroll projects right"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="w-full max-w-[360px] space-y-3">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-fluid text-white/38">
                <span>Work Progress</span>
                <span>{Math.round(progress * 100)}%</span>
              </div>
              <div className="h-px bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-ivory via-white to-transparent transition-[width] duration-300"
                  style={{ width: `${Math.max(progress * 100, projects.length > 1 ? 14 : 100)}%` }}
                />
              </div>
            </div>
          </div>
        </Reveal>

        <div
          ref={railRef}
          onScroll={updateProgress}
          className="hide-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pr-5 scroll-smooth"
        >
          <Reveal className="snap-start min-w-[88%] sm:min-w-[70%] lg:min-w-[38rem] xl:min-w-[42rem]">
            <div className="luxe-panel flex h-full flex-col justify-between p-6 md:p-8">
              <div>
                <p className="text-[10px] uppercase tracking-fluid text-white/30">Work Index</p>
                <p className="mt-5 font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.92] tracking-[-0.08em] text-ivory">
                  Six concepts, one premium standard.
                </p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Focus</p>
                  <p className="mt-3 text-base font-semibold text-ivory">Premium direction</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Motion</p>
                  <p className="mt-3 text-base font-semibold text-ivory">Polished flow</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Result</p>
                  <p className="mt-3 text-base font-semibold text-ivory">Memorable presence</p>
                </div>
              </div>
            </div>
          </Reveal>

          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="luxe-panel snap-start min-w-[90%] overflow-hidden p-4 md:p-5 sm:min-w-[78%] xl:min-w-[62rem]"
            >
              <div className="grid gap-6 lg:grid-cols-[1.06fr_0.94fr]">
                <Reveal delay={0.03 + index * 0.03}>
                  <ProjectPreview
                    title={project.title}
                    category={project.category}
                    tagline={project.tagline}
                    tone={project.tone}
                    year={project.year}
                  />
                </Reveal>

                <Reveal delay={0.08 + index * 0.03} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[10px] uppercase tracking-fluid text-white/34">
                        {project.index} / {project.category}
                      </p>
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-ivory transition hover:-translate-y-0.5 hover:bg-white/[0.08]"
                        aria-label={`Open ${project.title}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <h3 className="mt-5 max-w-[520px] font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.92] tracking-[-0.07em] text-ivory">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-[560px] text-sm leading-7 text-white/60 md:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div key={metric} className="rounded-[24px] border border-white/10 bg-black/20 p-4">
                        <p className="text-[10px] uppercase tracking-fluid text-white/34">Highlight</p>
                        <p className="mt-4 text-base font-semibold leading-snug text-ivory">{metric}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
