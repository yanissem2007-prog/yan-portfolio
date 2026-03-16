import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

function Loader({ onComplete }) {
  const rootRef = useRef(null);
  const panelsRef = useRef([]);
  const linesRef = useRef([]);
  const detailRef = useRef(null);
  const progressRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        onComplete?.();
      }, 900);

      return () => window.clearTimeout(timer);
    }

    const context = gsap.context(() => {
      gsap.set(panelsRef.current, { yPercent: 100 });
      gsap.set(linesRef.current, { yPercent: 110 });
      gsap.set(detailRef.current, { opacity: 0, y: 24 });
      gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left center' });

      const timeline = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => onComplete?.(),
      });

      timeline
        .to(panelsRef.current, {
          yPercent: 0,
          duration: 0.6,
          stagger: 0.08,
        })
        .to(
          linesRef.current,
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.1,
          },
          '-=0.22',
        )
        .to(
          detailRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          '-=0.45',
        )
        .to(
          progressRef.current,
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power2.inOut',
          },
          '-=0.35',
        )
        .to(
          linesRef.current,
          {
            yPercent: -115,
            duration: 0.75,
            stagger: 0.08,
          },
          '+=0.12',
        )
        .to(
          detailRef.current,
          {
            opacity: 0,
            y: -16,
            duration: 0.4,
          },
          '<',
        )
        .to(
          panelsRef.current,
          {
            yPercent: -100,
            duration: 0.72,
            stagger: 0.08,
          },
          '-=0.34',
        );
    }, rootRef);

    return () => context.revert();
  }, [onComplete, prefersReducedMotion]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,138,162,0.32),transparent_32%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_18%)]" />
      <div className="absolute inset-0 bg-noise opacity-10" />
      <div className="absolute inset-0 grid grid-cols-3">
        {['#12141a', '#0c0c0f', '#161a22'].map((panelColor, index) => (
          <div
            key={panelColor}
            ref={(element) => {
              panelsRef.current[index] = element;
            }}
            className="h-full w-full border-r border-white/6"
            style={{ background: panelColor }}
          />
        ))}
      </div>

      <div className="section-shell relative flex h-full flex-col justify-between pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="eyebrow">Luxury Intro Sequence</div>

        <div className="space-y-3 md:space-y-5">
          {['YANIS', 'DIGITAL CAMPAIGN', 'FULL STACK MOTION'].map((line, index) => (
            <div key={line} className="overflow-hidden">
              <div
                ref={(element) => {
                  linesRef.current[index] = element;
                }}
                className={`font-display leading-[0.84] tracking-[-0.08em] ${
                  index === 0
                    ? 'text-[clamp(4.8rem,18vw,12rem)] text-ivory'
                    : 'text-[clamp(1.7rem,5vw,3.8rem)] text-white/78'
                }`}
              >
                {line}
              </div>
            </div>
          ))}
        </div>

        <div ref={detailRef} className="space-y-4">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-fluid text-white/42">
            <span>Promotional Portfolio Experience</span>
            <span>Code / Motion / Identity</span>
          </div>
          <div className="h-px bg-white/10">
            <div ref={progressRef} className="h-full bg-gradient-to-r from-ivory via-white to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loader;
