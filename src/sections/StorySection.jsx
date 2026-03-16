import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { storyContent } from '../data/siteContent';

function StorySection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [52, -52]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 0.98]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section ref={sectionRef} className="pt-20 md:pt-24 lg:pt-28">
      <div className="section-shell">
        <div className="grid gap-8 xl:grid-cols-[0.84fr_1.16fr] xl:items-start">
          <motion.div style={{ y: textY }} className="xl:sticky xl:top-28">
            <Reveal>
              <SectionHeading
                eyebrow={storyContent.eyebrow}
                title={storyContent.title}
                description={storyContent.copy}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-10 max-w-[620px] font-editorial text-[clamp(2.4rem,6vw,4.8rem)] italic leading-[0.92] text-white/88">
                {storyContent.quote}
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              {storyContent.chapters.map((chapter, index) => (
                <Reveal key={chapter} delay={0.1 + index * 0.05}>
                  <div className="surface-panel flex items-start gap-4 p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-fluid text-white/30">
                      0{index + 1}
                    </span>
                    <p className="text-sm leading-7 text-white/58">{chapter}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </motion.div>

          <Reveal delay={0.12}>
            <div className="luxe-panel relative min-h-[540px] overflow-hidden p-4 md:min-h-[680px] md:p-5 xl:min-h-[860px]">
              <img
                src={storyContent.atmosphereSrc}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-full w-full object-cover opacity-12 mix-blend-screen"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.1),_transparent_26%)]" />
              <motion.img
                src={storyContent.portrait.src}
                alt={storyContent.portrait.alt}
                className="portrait-container h-full w-full object-cover sharp-image clear-hover"
                style={{ y: imageY, scale: imageScale, objectPosition: storyContent.portrait.objectPosition }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,4,4,0.08),rgba(4,4,4,0.74))]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,4,4,0.45),transparent_42%,rgba(4,4,4,0.28))]" />
              <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/50 backdrop-blur-xl md:left-6 md:top-6">
                {storyContent.portrait.label}
              </div>
              <div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6">
                <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr] xl:items-end">
                  <div>
                    <div className="space-y-1 font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.84] tracking-[-0.08em] text-white/[0.14]">
                      {storyContent.portrait.backdropWords.map((word) => (
                        <div key={word}>{word}</div>
                      ))}
                    </div>
                    <div className="mt-6 max-w-[520px] rounded-[28px] border border-white/10 bg-black/28 p-5 backdrop-blur-2xl">
                      <p className="text-[10px] uppercase tracking-fluid text-white/36">Caption</p>
                      <p className="mt-3 text-sm leading-7 text-white/64">{storyContent.portrait.caption}</p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[28px] border border-white/10 bg-black/32 p-5 backdrop-blur-2xl">
                      <p className="text-[10px] uppercase tracking-fluid text-white/36">Atmosphere</p>
                      <p className="mt-3 font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[0.95] tracking-[-0.06em] text-ivory">
                        Campaign visual. Stronger memory. Controlled mood.
                      </p>
                    </div>
                    <div className="rounded-[28px] border border-white/10 bg-black/28 p-5 backdrop-blur-2xl">
                      <p className="text-[10px] uppercase tracking-fluid text-white/36">Intent</p>
                      <p className="mt-3 text-sm leading-7 text-white/62">
                        The storytelling section now leans into symbolic dark imagery to keep the portfolio cinematic without falling back on generic stock visuals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default StorySection;
