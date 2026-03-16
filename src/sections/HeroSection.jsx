import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedButton from '../components/AnimatedButton';
import EditorialImage from '../components/EditorialImage';
import FloatingBadge from '../components/FloatingBadge';
import Reveal from '../components/Reveal';
import { heroContent } from '../data/siteContent';

function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const labelY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pb-20 pt-32 md:pb-24 md:pt-40 lg:pb-28 lg:pt-44"
    >
      <img
        src={heroContent.atmosphereSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[82%] w-[34%] object-cover opacity-12 mix-blend-screen xl:block"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(118,132,156,0.22),transparent_24%),radial-gradient(circle_at_86%_14%,rgba(255,255,255,0.08),transparent_18%)]" />

      <div className="section-shell">
        <div className="grid gap-10 xl:grid-cols-[0.88fr_1.12fr] xl:items-end">
          <div className="relative z-10 max-w-[760px]">
            <Reveal>
              <span className="eyebrow">{heroContent.eyebrow}</span>
            </Reveal>

            <Reveal delay={0.04}>
              <p className="mt-6 max-w-[640px] text-[11px] font-semibold uppercase tracking-[0.35em] text-white/42">
                {heroContent.lead}
              </p>
            </Reveal>

            <div className="mt-7 space-y-3">
              {heroContent.titleLines.map((line, index) => (
                <Reveal key={line} delay={0.08 + index * 0.06}>
                  <div
                    className={`font-display leading-[0.82] tracking-[-0.08em] ${
                      index === 0
                        ? 'text-[clamp(5.2rem,18vw,12.4rem)] text-ivory'
                        : 'max-w-[720px] text-[clamp(2rem,6vw,4.6rem)] text-white/82'
                    }`}
                  >
                    {line}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                <p className="text-base leading-8 text-white/64 md:text-lg">{heroContent.description}</p>
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Campaign Note</p>
                  <p className="mt-4 text-sm leading-7 text-white/56">{heroContent.detail}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
              {heroContent.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/56"
                >
                  {chip}
                </span>
              ))}
            </Reveal>

            <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-4">
              <AnimatedButton to="/#work">View My Work</AnimatedButton>
              <AnimatedButton to="/#contact" variant="secondary">
                Contact Me
              </AnimatedButton>
            </Reveal>

            <Reveal delay={0.36} className="mt-12 grid gap-3 sm:grid-cols-3">
              {heroContent.stats.map((item) => (
                <div key={item.value} className="luxe-panel min-h-[138px] p-5">
                  <p className="text-[10px] uppercase tracking-fluid text-white/30">{item.value}</p>
                  <p className="mt-6 text-lg font-semibold leading-snug text-ivory">{item.label}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal className="relative" delay={0.16}>
            <motion.div
              className="pointer-events-none absolute -left-8 top-12 hidden font-editorial text-[clamp(4.5rem,10vw,8rem)] italic leading-none text-white/14 xl:block"
              style={{ y: labelY }}
            >
              Luxury
              <br />
              Identity
            </motion.div>

            <motion.div style={{ y: heroImageY, scale: heroImageScale }} className="relative xl:pl-8">
              <EditorialImage
                src={heroContent.portrait.src}
                alt={heroContent.portrait.alt}
                label={heroContent.portrait.label}
                caption={heroContent.portrait.caption}
                objectPosition={heroContent.portrait.objectPosition}
                backdropWords={heroContent.portrait.backdropWords}
                backdropClassName="text-left md:text-right"
                frameClassName="left-[12%] right-4 md:left-[24%] md:right-6"
                className="min-h-[580px] sm:min-h-[690px] xl:min-h-[820px]"
              />
            </motion.div>

            <FloatingBadge className="-left-2 top-14" label="Presence" value="Young, clean, cinematic" />
            <FloatingBadge className="right-0 top-1/3" label="Direction" value="Campaign, not template" />
            <FloatingBadge className="left-8 bottom-0" label="Mindset" value="Code x Motion x Discipline" />
          </Reveal>
        </div>

        <Reveal delay={0.4} className="mt-12">
          <div className="luxe-panel overflow-hidden p-4 md:p-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-fluid text-white/34">Scrolling Campaign</p>
                <p className="mt-3 max-w-[620px] font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.94] tracking-[-0.05em] text-ivory">
                  Built to feel fluid from the first reveal to the final frame.
                </p>
              </div>
              <motion.a
                href="#about"
                className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-fluid text-white/48"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="h-px w-14 bg-white/20" />
                Scroll Into The Story
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default HeroSection;
