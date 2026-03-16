import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedButton from '../components/AnimatedButton';
import Reveal from '../components/Reveal';
import { heroContent } from '../data/siteContent';

function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden pt-28 md:pt-36 lg:pt-40"
    >
      <motion.img
        src={heroContent.portrait.src}
        alt={heroContent.portrait.alt}
        className="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover brightness-[0.72] contrast-[1.18] saturate-[0.82]"
        style={{
          y: backgroundY,
          scale: backgroundScale,
          objectPosition: heroContent.portrait.objectPosition,
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(4,4,4,0.9),rgba(4,4,4,0.62)_34%,rgba(4,4,4,0.46)_58%,rgba(4,4,4,0.84))]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_52%_24%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_78%_14%,rgba(108,126,168,0.18),transparent_22%),linear-gradient(180deg,rgba(4,4,4,0.1),rgba(4,4,4,0.72))]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-12" />

      <div className="section-shell pb-20 md:pb-24 lg:pb-28">
        <div className="max-w-[860px]">
          <Reveal>
            <span className="eyebrow">{heroContent.eyebrow}</span>
          </Reveal>

          <Reveal delay={0.04}>
            <p className="mt-6 max-w-[680px] text-[11px] font-semibold uppercase tracking-[0.32em] text-white/50">
              {heroContent.lead}
            </p>
          </Reveal>

          <div className="mt-6 space-y-2">
            {heroContent.titleLines.map((line, index) => (
              <Reveal key={line} delay={0.08 + index * 0.06}>
                <div
                  className={`font-display tracking-[-0.08em] ${
                    index === 0
                      ? 'text-[clamp(4.8rem,18vw,12rem)] leading-[0.82] text-ivory'
                      : 'max-w-[760px] text-[clamp(1.9rem,6vw,4.4rem)] leading-[0.9] text-white/86'
                  }`}
                >
                  {line}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.18}>
            <div className="mt-8 grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
              <p className="max-w-[620px] text-base leading-8 text-white/70 md:text-lg">
                {heroContent.description}
              </p>
              <div className="rounded-[28px] border border-white/10 bg-black/26 p-5 backdrop-blur-2xl">
                <p className="text-[10px] uppercase tracking-fluid text-white/36">Campaign Note</p>
                <p className="mt-4 text-sm leading-7 text-white/62">{heroContent.detail}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-3">
            {heroContent.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/10 bg-black/24 px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/58 backdrop-blur-xl"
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
              <div key={item.value} className="rounded-[26px] border border-white/10 bg-black/28 p-5 backdrop-blur-2xl">
                <p className="text-[10px] uppercase tracking-fluid text-white/34">{item.value}</p>
                <p className="mt-5 text-lg font-semibold leading-snug text-ivory">{item.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.42} className="mt-12">
          <div className="rounded-[28px] border border-white/10 bg-black/24 p-4 backdrop-blur-2xl md:p-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-fluid text-white/34">Hero Direction</p>
                <p className="mt-3 max-w-[620px] font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.94] tracking-[-0.05em] text-ivory">
                  One hero visual, text in front, cleaner composition.
                </p>
              </div>
              <motion.a
                href="#about"
                className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-fluid text-white/50"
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
