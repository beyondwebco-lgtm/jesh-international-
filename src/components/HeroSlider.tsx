'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SpiceParticles } from './SpiceParticles';
import { LUXURY_EASE } from './Reveal';

interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const SLIDES: HeroSlide[] = [
  {
    id: 'spices',
    eyebrow: '01 · Authentic Indian Spices',
    heading: 'From Farm to Family',
    description:
      'Discover the rich aroma, authentic flavours and natural goodness of carefully sourced Indian spices.',
    image: '/images/hero-spices.webp',
    alt: 'Whole Indian spices including cardamom, cinnamon, star anise, red chillies, turmeric, cloves and black pepper on dark wood',
    primaryCta: { label: 'Explore Our Products', href: '/products/' },
    secondaryCta: { label: 'Get a Wholesale Quote', href: '/contact/#enquiry' },
  },
  {
    id: 'teas',
    eyebrow: '02 · Premium Assam Teas',
    heading: 'Exceptional Tea. Extraordinary Moments.',
    description:
      'Experience our collection of 24 premium flavoured teas, sourced directly from a tea blender in Guwahati, Assam.',
    image: '/images/hero-tea.webp',
    alt: 'Steaming handcrafted teacup pouring amber Assam tea beside loose leaves, dried rose petals and peach slices overlooking misty tea hills',
    primaryCta: { label: 'Explore Our Products', href: '/products/premium-teas/' },
    secondaryCta: { label: 'Get a Wholesale Quote', href: '/contact/#enquiry' },
  },
  {
    id: 'trade',
    eyebrow: '03 · Wholesale & Global Trade',
    heading: 'Rooted in India. Growing Beyond Borders.',
    description:
      'Supplying quality spices, teas and agricultural products with ambitions to reach international markets.',
    image: '/images/hero-trade.webp',
    alt: 'Heritage jute burlap sacks and antique brass bowls filled with whole Indian spices lit by warm golden sunbeams',
    primaryCta: { label: 'Explore Our Products', href: '/global-trade/' },
    secondaryCta: { label: 'Get a Wholesale Quote', href: '/contact/#enquiry' },
  },
];

const SLIDE_DURATION_MS = 7200;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 60, damping: 24, mass: 0.8 });
  const parallaxY = useSpring(rawY, { stiffness: 60, damping: 24, mass: 0.8 });

  const goTo = useCallback((idx: number) => {
    setActiveIndex((idx + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || window.innerWidth < 1024) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * -22);
    rawY.set(normY * -14);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setIsPaused(false);
  };

  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
      aria-label="Featured collections"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-espresso-deep flex flex-col justify-end"
    >
      {/* Crossfading photographic backgrounds with slow zoom & subtle mouse parallax */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.02 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.15, ease: LUXURY_EASE },
            scale: { duration: 7.4, ease: 'easeOut' },
          }}
          style={prefersReduced ? undefined : { x: parallaxX, y: parallaxY }}
          className="absolute -inset-6 will-change-transform"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.alt}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric layered dark overlays for crisp typography legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso-deep/92 via-espresso-deep/62 to-espresso-deep/28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso via-espresso-deep/25 to-espresso-deep/60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(201,164,92,0.12),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Slow drifting spice dust particles */}
      <SpiceParticles className="z-10 opacity-85" />

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-36 pb-16 lg:pb-24">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
            >
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
                className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold-light"
              >
                <span className="inline-block h-px w-10 bg-gold/80" aria-hidden="true" />
                <span>{activeSlide.eyebrow}</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
                className="font-serif text-[clamp(2.8rem,6.4vw,5.4rem)] font-medium leading-[1.03] tracking-[-0.02em] text-ivory text-balance"
              >
                {activeSlide.heading}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28, ease: LUXURY_EASE }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ivory-muted/95"
              >
                {activeSlide.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.38, ease: LUXURY_EASE }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Link
                  href={activeSlide.primaryCta.href}
                  className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-espresso-deep transition-all duration-300 hover:bg-gold-light"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href={activeSlide.secondaryCta.href}
                  className="group inline-flex items-center gap-3 border border-ivory/45 bg-espresso-deep/45 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-espresso-deep/75 hover:text-gold-light"
                >
                  <span>{activeSlide.secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Controls & Editorial Progress Bars */}
        <div className="mt-14 lg:mt-20 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-t border-gold/20 pt-6">
          <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full sm:max-w-2xl">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className="group text-left cursor-pointer focus:outline-none"
                  aria-label={`View slide ${idx + 1}: ${slide.heading}`}
                >
                  <div className="h-[2px] w-full overflow-hidden bg-ivory/20 mb-3">
                    {isActive && (
                      <motion.div
                        key={`progress-${slide.id}-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPaused || prefersReduced ? 0.3 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full w-full bg-gold"
                      />
                    )}
                  </div>
                  <p
                    className={`text-[10px] uppercase tracking-[0.22em] transition-colors ${
                      isActive ? 'text-gold-light' : 'text-ivory-subtle/75 group-hover:text-ivory'
                    }`}
                  >
                    0{idx + 1}
                  </p>
                  <p
                    className={`mt-1 hidden sm:block font-serif text-base truncate transition-colors ${
                      isActive ? 'text-ivory' : 'text-ivory-subtle/70 group-hover:text-ivory-muted'
                    }`}
                  >
                    {idx === 0 ? 'Indian Spices' : idx === 1 ? 'Assam Teas' : 'Global Trade'}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center border border-gold/35 bg-espresso-deep/45 text-ivory transition-colors hover:border-gold hover:text-gold-light cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center border border-gold/35 bg-espresso-deep/45 text-ivory transition-colors hover:border-gold hover:text-gold-light cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
