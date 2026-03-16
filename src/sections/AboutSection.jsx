import { Braces, Lightbulb, Monitor, Sparkles, TrendingUp } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { aboutContent, aboutHighlights } from '../data/siteContent';

const iconMap = {
  braces: Braces,
  layout: Monitor,
  sparkles: Sparkles,
  trend: TrendingUp,
  idea: Lightbulb,
};

function AboutSection() {
  return (
    <section id="about" className="pt-20 md:pt-24 lg:pt-28">
      <div className="section-shell">
        <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-8">
            <Reveal>
              <SectionHeading
                eyebrow={aboutContent.eyebrow}
                title={aboutContent.title}
                description={aboutContent.body}
              />
            </Reveal>

            <Reveal delay={0.06}>
              <div className="luxe-panel p-6 md:p-7">
                <p className="font-editorial text-[clamp(2rem,5vw,3.6rem)] italic leading-[0.94] text-white/86">
                  {aboutContent.quote}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3">
              {aboutContent.metrics.map((metric, index) => (
                <Reveal key={metric.value} delay={0.08 + index * 0.04}>
                  <div className="surface-panel h-full p-5">
                    <p className="text-[10px] uppercase tracking-fluid text-white/30">{metric.value}</p>
                    <p className="mt-4 text-sm leading-7 text-white/58">{metric.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {aboutHighlights.map((item, index) => {
                const Icon = iconMap[item.icon];

                return (
                  <Reveal key={item.title} delay={0.1 + index * 0.04}>
                    <div className="surface-panel h-full p-5 md:p-6">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                          <Icon className="h-5 w-5 text-ivory" />
                        </div>
                        <span className="text-[10px] uppercase tracking-fluid text-white/28">0{index + 1}</span>
                      </div>
                      <h3 className="mt-8 text-xl font-semibold text-ivory">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-white/58">{item.copy}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="flex flex-wrap gap-4" delay={0.18}>
              <AnimatedButton href="https://github.com/yanissem2007-prog">View GitHub Profile</AnimatedButton>
              <AnimatedButton to="/#contact" variant="secondary">
                Start a Conversation
              </AnimatedButton>
            </Reveal>
          </div>

          <div className="space-y-5 xl:pl-8">
            <Reveal delay={0.08}>
              <div className="luxe-panel overflow-hidden p-4 md:p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10">
                  <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(6,6,6,0.08),rgba(6,6,6,0.68))]" />
                  <div className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/42 backdrop-blur-xl md:left-5 md:top-5">
                    {aboutContent.portrait.label}
                  </div>
                  <div className="absolute right-4 top-4 z-20 text-right font-display text-[clamp(2.2rem,7vw,5.6rem)] leading-[0.84] tracking-[-0.08em] text-white/[0.08] md:right-5 md:top-5">
                    {aboutContent.portrait.backdropWords.map((word) => (
                      <div key={word}>{word}</div>
                    ))}
                  </div>
                  <img
                    src={aboutContent.portrait.src}
                    alt={aboutContent.portrait.alt}
                    className="w-full h-auto max-h-[500px] md:max-h-[600px] object-contain sharp-image clear-hover mx-auto transition-all duration-700 hover:scale-[1.02]"
                    style={{ objectPosition: aboutContent.portrait.objectPosition }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-20 md:bottom-5 md:left-5 md:right-5">
                    <div className="rounded-[24px] border border-white/10 bg-black/30 p-4 backdrop-blur-2xl">
                      <p className="text-[10px] uppercase tracking-fluid text-white/36">Caption</p>
                      <p className="mt-3 text-sm leading-7 text-white/62">{aboutContent.portrait.caption}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="surface-panel p-5">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Image Direction</p>
                  <p className="mt-4 text-sm leading-7 text-white/60">
                    The about photo now keeps a more natural landscape composition instead of forcing a portrait crop.
                  </p>
                </div>
                <div className="surface-panel p-5">
                  <p className="text-[10px] uppercase tracking-fluid text-white/34">Result</p>
                  <p className="mt-4 text-sm leading-7 text-white/60">
                    Better proportions, cleaner face framing and a more professional visual balance on desktop and mobile.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
