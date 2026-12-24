'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SOURCING_JOURNEY } from '@/data/site';
import { Reveal, SplitHeading, MaskReveal } from './Reveal';

export function SourcingJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="farm-to-family"
      className="relative bg-espresso py-24 sm:py-32 text-ivory grain-overlay border-t border-gold/15"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-16 sm:mb-24">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light mb-4">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              Our Sourcing Process
            </p>
          </Reveal>
          <SplitHeading
            text="From Farm to Family"
            className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.06] text-ivory"
          />
          <Reveal delay={0.14}>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory-muted/90">
              Every spice pod, tea leaf, and fresh agricultural harvest follows a thoughtful path —
              preserving authentic Indian character from origin regions to kitchens and wholesale
              partners.
            </p>
          </Reveal>
        </div>

        {/* Progressive animated timeline */}
        <div ref={containerRef} className="relative">
          {/* Background track line */}
          <div
            className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gold/18"
            aria-hidden="true"
          />
          {/* Scroll-driven animated gold spine */}
          <motion.div
            style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY, transformOrigin: 'top center' }}
            className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-gold via-saffron to-gold will-change-transform"
            aria-hidden="true"
          />

          {/* Mobile left rail */}
          <div
            className="md:hidden absolute top-0 bottom-0 left-[19px] w-px bg-gold/25"
            aria-hidden="true"
          />

          <div className="space-y-16 sm:space-y-24">
            {SOURCING_JOURNEY.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                >
                  {/* Step Marker */}
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center border border-gold/75 bg-espresso-deep font-serif text-sm tracking-widest text-gold-light shadow-[0_0_24px_rgba(201,164,92,0.18)]"
                    aria-hidden="true"
                  >
                    {item.step}
                  </div>

                  {/* Mobile step marker */}
                  <div className="md:hidden flex items-center gap-4">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center border border-gold/75 bg-espresso-deep font-serif text-sm text-gold-light">
                      {item.step}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.24em] text-gold/85">
                      {item.subtitle}
                    </span>
                  </div>

                  {/* Text block */}
                  <div
                    className={`pl-12 sm:pl-14 md:pl-0 md:col-span-5 ${
                      reversed ? 'md:order-2 md:col-start-8 md:text-left' : 'md:order-1 md:text-right'
                    }`}
                  >
                    <Reveal delay={0.08}>
                      <p className="hidden md:block text-[11px] uppercase tracking-[0.26em] text-gold/90 mb-3">
                        Step {item.step} · {item.subtitle}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl text-ivory leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-ivory-muted/85">
                        {item.description}
                      </p>
                    </Reveal>
                  </div>

                  {/* Image block */}
                  <div
                    className={`pl-12 sm:pl-14 md:pl-0 md:col-span-5 ${
                      reversed ? 'md:order-1 md:col-start-1' : 'md:order-2 md:col-start-8'
                    }`}
                  >
                    <MaskReveal delay={0.12}>
                      <div className="overflow-hidden border border-gold/25 bg-espresso-deep p-2">
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center will-change-transform transition-transform duration-700 hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/45 via-transparent to-transparent" />
                        </div>
                      </div>
                    </MaskReveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
