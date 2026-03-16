import AnimatedButton from '../components/AnimatedButton';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { skills } from '../data/siteContent';

function SkillsSection() {
  return (
    <section id="skills" className="pt-20 md:pt-24 lg:pt-28">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Skills"
                title="A clean skill set with visual sensitivity and growth in motion."
                description="The goal is not only to build interfaces that work, but to shape experiences that look polished, feel smooth and stay maintainable."
              />
            </Reveal>
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/52">
                10 Core Focus Areas
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/52">
                Mobile-First Execution
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/52">
                Premium Motion Thinking
              </span>
            </Reveal>
            <Reveal delay={0.14} className="mt-8">
              <AnimatedButton to="/#contact" variant="secondary">
                Let&apos;s Work Together
              </AnimatedButton>
            </Reveal>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((skill, index) => (
              <Reveal key={skill.title} delay={index * 0.03}>
                <div className="surface-panel h-full p-5 md:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-fluid text-white/32">0{index + 1}</span>
                    <span className="text-[10px] uppercase tracking-fluid text-white/42">{skill.level}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold leading-snug text-ivory">{skill.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/58">{skill.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
