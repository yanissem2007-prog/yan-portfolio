import { Github, Instagram, Mail, Phone } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { contactContent } from '../data/siteContent';

const contactCards = [
  { label: 'Phone', value: contactContent.phone, href: `tel:${contactContent.phone}`, icon: Phone },
  { label: 'Email', value: contactContent.email, href: `mailto:${contactContent.email}`, icon: Mail },
  { label: 'Instagram', value: '@yanis__sem', href: contactContent.instagram, icon: Instagram },
  { label: 'GitHub', value: 'yanissem2007-prog', href: contactContent.github, icon: Github },
];

function ContactSection() {
  return (
    <section id="contact" className="pb-10 pt-20 md:pb-12 md:pt-24 lg:pt-28">
      <div className="section-shell">
        <div className="luxe-panel relative min-h-[720px] overflow-hidden p-6 md:p-8 lg:p-10">
          <img
            src={contactContent.atmosphereSrc}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-24 blur-[2px]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,4,4,0.92),rgba(4,4,4,0.62)_48%,rgba(4,4,4,0.82))]" />
          <div className="absolute inset-0 bg-noise opacity-10" />

          <div className="relative grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-end">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow={contactContent.eyebrow}
                  title={contactContent.title}
                  description={contactContent.copy}
                />
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <AnimatedButton href={`mailto:${contactContent.email}`}>Email Me</AnimatedButton>
                  <AnimatedButton href={contactContent.github} variant="secondary">
                    View GitHub
                  </AnimatedButton>
                  <AnimatedButton href={contactContent.instagram} variant="secondary">
                    Visit Instagram
                  </AnimatedButton>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {contactCards.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="surface-panel flex h-full flex-col rounded-[26px] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]"
                        style={{ transitionDelay: `${index * 40}ms` }}
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                          <Icon className="h-5 w-5 text-ivory" />
                        </div>
                        <p className="mt-8 text-[10px] uppercase tracking-fluid text-white/36">{item.label}</p>
                        <p className="mt-3 break-all text-sm font-semibold leading-6 text-ivory md:text-base">{item.value}</p>
                      </a>
                    );
                  })}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-[30px] border border-white/10 bg-black/36 p-4 shadow-glow backdrop-blur-2xl">
                  <div className="relative min-h-[340px] overflow-hidden rounded-[24px] border border-white/10">
                    <img
                      src={contactContent.portraitSrc}
                      alt={contactContent.portraitAlt}
                      className="absolute inset-0 h-full w-full object-cover brightness-[0.9] contrast-[1.08]"
                      style={{ objectPosition: contactContent.portraitPosition }}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,4,4,0.12),rgba(4,4,4,0.7))]" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-[10px] uppercase tracking-fluid text-white/42">Direct Contact</p>
                      <p className="mt-2 font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.94] tracking-[-0.06em] text-ivory">
                        Personal profile, premium atmosphere, real identity.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-[28px] border border-white/10 bg-black/30 p-5 backdrop-blur-2xl">
                    <p className="text-[10px] uppercase tracking-fluid text-white/34">Availability</p>
                    <p className="mt-4 text-base leading-7 text-white/62">
                      Open to building modern landing pages, premium showcase websites and personal brand portfolios with stronger motion direction.
                    </p>
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-black/30 p-5 backdrop-blur-2xl">
                    <p className="text-[10px] uppercase tracking-fluid text-white/34">Direction</p>
                    <p className="mt-4 font-editorial text-[clamp(2rem,5vw,3.5rem)] italic leading-[0.94] text-white/86">
                      Let the final screen feel as strong as the first one.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
