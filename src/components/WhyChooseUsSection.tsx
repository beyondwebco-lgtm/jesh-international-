'use client';

import {
  Sprout,
  Sparkles,
  Leaf,
  ShieldCheck,
  Package,
  Award,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '@/data/site';
import { Reveal, SplitHeading } from './Reveal';

const ICON_MAP = {
  Sprout,
  Sparkles,
  Leaf,
  ShieldCheck,
  Package,
  Award,
};

export function WhyChooseUsSection() {
  return (
    <section className="relative bg-espresso-deep py-24 sm:py-32 text-ivory grain-overlay border-t border-gold/15">
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-16">
          <div className="max-w-2xl">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light mb-4">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                The JESH Standard
              </p>
            </Reveal>
            <SplitHeading
              text="Why Choose JESH International"
              className="font-serif text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.08] text-ivory"
            />
          </div>
          <Reveal delay={0.14} className="max-w-md">
            <p className="text-sm sm:text-base leading-relaxed text-ivory-muted/85">
              Jesh International, marketing an aromatic blend of quintessential Indian spices that
              are sourced naturally —{' '}
              <strong className="font-semibold text-gold-light">
                NO artificial flavors, colors, or preservatives.
              </strong>
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="group h-full border border-gold/22 bg-espresso-surface/75 p-8 transition-all duration-500 hover:border-gold/65 hover:bg-espresso-light/65">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center border border-gold/40 bg-espresso-deep/80 text-gold transition-colors duration-300 group-hover:border-gold group-hover:text-gold-light">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl leading-snug text-ivory group-hover:text-gold-light transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-muted/85">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
