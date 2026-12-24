'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { LUXURY_EASE, Reveal } from './Reveal';

const FOUNDER_HIGHLIGHTS = [
  {
    value: '3',
    suffix: ' Years',
    label: 'Business Experience',
    note: 'Active domestic supply across Karnataka, Andhra Pradesh & Rajasthan',
  },
  {
    value: '24',
    suffix: ' Varieties',
    label: 'Premium Flavoured Teas',
    note: 'Sourced directly from a tea blender in Guwahati, Assam',
  },
  {
    value: '7',
    suffix: ' Varieties',
    label: 'Assam Tea Leaves',
    note: 'Selected Assam loose-leaf teas for wholesale enquiries',
  },
  {
    value: 'Vision',
    suffix: '',
    label: 'International Expansion Vision',
    note: 'Planned future markets: UAE, Qatar, Kuwait & Malaysia',
  },
] as const;

interface FounderSectionProps {
  expanded?: boolean;
  id?: string;
}

export function FounderSection({ expanded = false, id = 'founder' }: FounderSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle GPU parallax strictly inside overflow-hidden portrait frame
  const portraitY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  // Subtle understated botanical edge drift
  const botanicalYLeft = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const botanicalYRight = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative overflow-hidden border-y border-gold/25 bg-gradient-to-br from-espresso-deep via-forest-deep to-espresso-deep py-24 sm:py-32 text-ivory grain-overlay"
    >
      {/* Subtle luxury radial atmosphere harmonizing Forest Green #233C2A & Deep Espresso #1C120B */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_36%,rgba(35,60,42,0.72),transparent_60%),radial-gradient(ellipse_at_82%_72%,rgba(201,164,92,0.09),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Understated botanical line-art: Tea leaf branch (top-left edge) */}
      <motion.svg
        style={prefersReduced ? undefined : { y: botanicalYLeft }}
        viewBox="0 0 260 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-12 w-52 sm:w-64 opacity-[0.08] text-gold will-change-transform"
      >
        <path
          d="M18 300C58 228 112 152 198 42"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M92 184C54 166 36 128 46 92C82 108 106 144 92 184Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M128 134C138 92 172 68 212 66C198 106 168 130 128 134Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M66 232C98 210 142 214 168 238C136 254 96 252 66 232Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </motion.svg>

      {/* Understated botanical line-art: Cinnamon quills & cardamom pods (bottom-right edge) */}
      <motion.svg
        style={prefersReduced ? undefined : { y: botanicalYRight }}
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 bottom-8 w-56 sm:w-72 opacity-[0.075] text-gold will-change-transform"
      >
        {/* Cinnamon quill silhouette */}
        <path
          d="M84 244L236 68C244 60 256 70 248 79L98 256C90 264 76 252 84 244Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <ellipse cx="242" cy="73" rx="6" ry="8" transform="rotate(42 242 73)" stroke="currentColor" strokeWidth="1" />
        {/* Cardamom pods */}
        <path
          d="M188 188C166 172 150 184 146 212C170 226 196 214 188 188Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path d="M150 208L184 192" stroke="currentColor" strokeWidth="0.9" />
        <path
          d="M226 208C214 188 194 192 182 214C198 232 222 230 226 208Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path d="M186 214L222 208" stroke="currentColor" strokeWidth="0.85" />
        {/* Delicate tea leaf */}
        <path
          d="M126 128C118 88 144 48 188 32C194 74 168 114 126 128Z"
          stroke="currentColor"
          strokeWidth="1.05"
        />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        {/* Two-column editorial profile — portrait displays first on mobile */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20 lg:items-center">
          {/* LEFT: Framed Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[440px] lg:max-w-none pr-2.5 pb-2.5 sm:pr-0 sm:pb-0">
              {/* Architectural offset antique-gold back frame */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 10, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.95, delay: 0.22, ease: LUXURY_EASE }}
                className="pointer-events-none absolute -bottom-0 -right-0 sm:-bottom-5 sm:-right-5 top-4 left-4 border border-gold/45"
                aria-hidden="true"
              />

              {/* Subtle architectural corner accents */}
              <span
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-8 w-8 border-t border-l border-gold/80"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-6 w-6 border-b border-l border-gold/45"
                aria-hidden="true"
              />

              {/* Outer dark espresso mat + gold hairline border */}
              <div className="relative overflow-hidden border border-gold/55 bg-espresso-deep p-2.5 sm:p-3 shadow-[0_28px_70px_rgba(0,0,0,0.52)]">
                {/* Smooth image mask reveal */}
                <motion.div
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0.2, clipPath: 'inset(10% 0% 10% 0%)' }
                  }
                  whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.05, ease: LUXURY_EASE }}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-espresso"
                >
                  <motion.img
                    src="/images/founder/sheela-jeremiah.webp"
                    alt="Mrs. Sheela Jeremiah, Proprietor of JESH INTERNATIONAL"
                    loading="lazy"
                    decoding="async"
                    style={prefersReduced ? undefined : { y: portraitY, scale: 1.05 }}
                    className="h-full w-full object-cover object-top will-change-transform"
                  />
                  {/* Delicate bottom vignette preserving natural facial appearance untouched */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-espresso-deep/65 via-espresso-deep/15 to-transparent"
                    aria-hidden="true"
                  />
                </motion.div>

                {/* Caption rail inside mat */}
                <div className="flex items-center justify-between gap-3 px-2 pt-3.5 pb-1 text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
                  <span className="text-gold-light">{SITE_CONFIG.proprietor}</span>
                  <span className="text-ivory-subtle">Proprietor</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Biography & Leadership Profile */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal y={18}>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold-light">
                <motion.span
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  style={{ transformOrigin: 'left center' }}
                  className="inline-block h-px w-10 bg-gold"
                  aria-hidden="true"
                />
                <span>Meet Our Proprietor</span>
              </div>
            </Reveal>

            <Reveal delay={0.08} y={22}>
              <h2
                id={`${id}-heading`}
                className="font-serif text-[clamp(2.35rem,4.5vw,4rem)] font-medium leading-[1.06] tracking-[-0.018em] text-ivory"
              >
                <span className="block">A Vision Rooted in Nature.</span>
                <span className="block text-gold-light/95">A Passion for Authenticity.</span>
              </h2>
            </Reveal>

            {/* Name & Designation */}
            <Reveal delay={0.14} y={18}>
              <div className="pt-2 pb-4 border-b border-gold/25 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <p className="font-serif text-2xl sm:text-3xl text-ivory">
                  {SITE_CONFIG.proprietor}
                </p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                  {SITE_CONFIG.proprietorRole}
                </p>
              </div>
            </Reveal>

            {/* Biography */}
            <Reveal delay={0.2} y={18}>
              <div className="space-y-4 text-[15px] sm:text-base leading-[1.82] text-ivory-muted/92 max-w-2xl">
                <p>
                  Mrs. Sheela Jeremiah is the visionary entrepreneur behind JESH INTERNATIONAL, a
                  business dedicated to bringing authentic Indian spices, premium Assam teas and
                  carefully sourced agricultural products to domestic and international markets.
                </p>
                <p>
                  With three years of business experience, she has established a wholesale supply
                  network across Karnataka, Andhra Pradesh and Rajasthan. Her passion for natural
                  ingredients, authentic flavours and quality products drives the company&apos;s
                  commitment to connecting farms with families.
                </p>
                <p>
                  Under her leadership, JESH INTERNATIONAL aims to expand into international
                  markets, including the UAE, Qatar, Kuwait and Malaysia.
                </p>
                <p>
                  Her vision is to build a trusted global brand that celebrates the richness of
                  Indian agriculture and its authentic flavours.
                </p>
                {expanded && (
                  <p>
                    Through close sourcing across established Indian growing regions — including
                    whole spices from Kerala and Northeast India, as well as 24 premium flavoured
                    tea varieties and 7 varieties of Assam tea leaves sourced directly from a tea
                    blender in Guwahati, Assam — she continues to focus on honest trade, natural
                    goodness, and lasting relationships with retailers, distributors, hospitality
                    buyers, and future international trade partners.
                  </p>
                )}
              </div>
            </Reveal>

            {/* Philosophy & Signature Tagline */}
            <Reveal delay={0.26} y={18}>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-l-2 border-gold/85 bg-espresso-deep/45 px-6 py-5 max-w-2xl">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-ivory-subtle mb-1">
                    Brand Philosophy
                  </p>
                  <p className="font-serif text-2xl sm:text-[26px] italic text-gold-light">
                    “{SITE_CONFIG.secondaryTagline}”
                  </p>
                </div>
                <div className="sm:border-l sm:border-gold/25 sm:pl-6 shrink-0">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-ivory-subtle mb-1">
                    Signature Tagline
                  </p>
                  <p className="font-serif text-sm sm:text-base tracking-[0.22em] text-ivory">
                    “{SITE_CONFIG.primaryTagline}”
                  </p>
                </div>
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal delay={0.32} y={16}>
              <div className="pt-2">
                <Link
                  href="/contact/#enquiry"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-espresso-deep transition-[background-color,color,transform] duration-300 hover:bg-gold-light"
                >
                  <span>Connect With Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Animated Golden Hairline Rule */}
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.05, ease: LUXURY_EASE }}
          style={{ transformOrigin: 'center center' }}
          className="gold-rule mt-20 mb-12"
          aria-hidden="true"
        />

        {/* 4 Business Highlights */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDER_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.08} y={20}>
              <div className="group h-full border border-gold/28 bg-espresso-deep/58 p-6 sm:p-7 transition-[border-color,background-color] duration-500 hover:border-gold/70 hover:bg-espresso-deep/80">
                <p className="font-serif text-3xl sm:text-4xl text-gold-light leading-none">
                  {item.value}
                  {item.suffix && (
                    <span className="text-lg font-normal text-ivory-muted/90">{item.suffix}</span>
                  )}
                </p>
                <div className="my-4 h-px w-10 bg-gold/45 transition-[width] duration-500 group-hover:w-16" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory">
                  {item.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ivory-subtle">
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
