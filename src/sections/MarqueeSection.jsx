import Reveal from '../components/Reveal';
import { marqueeRows } from '../data/siteContent';

function MarqueeSection() {
  return (
    <section className="pt-20 md:pt-24">
      <div className="space-y-4 border-y border-white/10 py-6 md:py-8">
        {marqueeRows.map((row, rowIndex) => {
          const items = [...row, ...row];
          const animationClass = rowIndex % 2 === 0 ? 'animate-marquee' : 'animate-marquee-reverse';

          return (
            <Reveal key={rowIndex} className="marquee-mask overflow-hidden" delay={rowIndex * 0.05}>
              <div className={`flex min-w-max gap-4 md:gap-6 ${animationClass}`}>
                {items.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-[11px] font-semibold uppercase tracking-fluid text-white/62 md:px-6"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default MarqueeSection;
