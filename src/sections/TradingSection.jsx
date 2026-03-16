import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { tradingContent } from '../data/siteContent';

function SignalGraph() {
  return (
    <svg viewBox="0 0 640 300" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 240H640" stroke="rgba(255,255,255,0.12)" />
      <path d="M0 190H640" stroke="rgba(255,255,255,0.07)" />
      <path d="M0 140H640" stroke="rgba(255,255,255,0.07)" />
      <path d="M0 90H640" stroke="rgba(255,255,255,0.07)" />
      <path
        d="M0 260C82 252 118 198 170 182C222 166 286 178 332 142C378 106 420 58 482 54C544 50 590 76 640 42"
        stroke="#F3EFE8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M0 270C82 246 118 230 170 208C222 186 286 198 332 170C378 142 420 118 482 104C544 90 590 102 640 84"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="482" cy="54" r="10" fill="#F3EFE8" fillOpacity="0.16" />
      <circle cx="482" cy="54" r="4" fill="#F3EFE8" />
    </svg>
  );
}

function TradingSection() {
  return (
    <section className="pt-20 md:pt-24 lg:pt-28">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,_rgba(255,255,255,0.04),_rgba(255,255,255,0.02),_rgba(25,25,25,0.9))] p-6 shadow-glow md:p-8 lg:p-12">
          <img
            src={tradingContent.atmosphereSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-16 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(122,138,165,0.26),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_35%)]" />
          <div className="absolute inset-0 bg-noise opacity-15" />
          <div className="relative grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow={tradingContent.eyebrow}
                  title={tradingContent.title}
                  description={tradingContent.copy}
                />
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {tradingContent.values.map((value, index) => (
                  <Reveal key={value.title} delay={index * 0.05}>
                    <div className="rounded-[24px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
                      <p className="text-[10px] uppercase tracking-fluid text-white/34">0{index + 1}</p>
                      <h3 className="mt-5 text-lg font-semibold text-ivory">{value.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-white/56">{value.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="surface-panel overflow-hidden p-5 md:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-fluid text-white/35">Mindset Graph</p>
                    <p className="mt-2 text-xl font-semibold text-ivory">Structure over noise</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/48">
                    Long-term View
                  </div>
                </div>
                <div className="mt-8 h-[260px] rounded-[24px] border border-white/10 bg-black/30 p-4">
                  <SignalGraph />
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-[10px] uppercase tracking-fluid text-white/34">Execution</p>
                    <p className="mt-3 text-base font-semibold text-ivory">Measured decisions</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-[10px] uppercase tracking-fluid text-white/34">Rhythm</p>
                    <p className="mt-3 text-base font-semibold text-ivory">Calm and repeatable</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-[10px] uppercase tracking-fluid text-white/34">Growth</p>
                    <p className="mt-3 text-base font-semibold text-ivory">Built to compound</p>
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

export default TradingSection;
