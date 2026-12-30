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
  shortLabel: string;
  heading: string;
  description: string;
  products?: string[];
  image: string;
  alt: string;
  objectPosition?: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const SLIDES: HeroSlide[] = [
  {
    id: 'spices',
    eyebrow: '01 · Authentic Indian Spices',
    shortLabel: 'Indian Spices',
    heading: 'From Farm to Family',
    description:
      'Jesh International, marketing an aromatic blend of quintessential Indian spices that are sourced naturally — NO artificial flavors, colors, or preservatives.',
    image: '/images/hero-spices.webp',
    alt: 'Whole Indian spices including cardamom, cinnamon, star anise, red chillies, turmeric, cloves and black pepper on dark wood',
    objectPosition: 'object-center',
    primaryCta: { label: 'Explore Our Products', href: '/products/' },
    secondaryCta: { label: 'Get a Wholesale Quote', href: '/contact/#enquiry' },
  },
  {
    id: 'teas',
    eyebrow: '02 · Premium Assam Teas',
    shortLabel: 'Assam Teas',
    heading: 'Exceptional Tea. Extraordinary Moments.',
    description:
      'Experience our collection of 9 premium flavoured teas, sourced directly from a tea blender in Guwahati, Assam.',
    image: '/images/hero-tea.webp',
    alt: 'Steaming handcrafted teacup pouring amber Assam tea beside loose leaves, dried rose petals and peach slices overlooking misty tea hills',
    objectPosition: 'object-center',
    primaryCta: { label: 'Explore Our Products', href: '/products/premium-teas/' },
    secondaryCta: { label: 'Get a Wholesale Quote', href: '/contact/#enquiry' },
  },
  {
    id: 'trade',
    eyebrow: '03 · Wholesale & Global Trade',
    shortLabel: 'Global Trade',
    heading: 'Rooted in India. Growing Beyond Borders.',
    description:
      'Supplying quality spices, teas and agricultural products with ambitions to reach international markets.',
    image: '/images/hero-trade.webp',
    alt: 'Heritage jute burlap sacks and antique brass bowls filled with whole Indian spices lit by warm golden sunbeams',
    objectPosition: 'object-center',
    primaryCta: { label: 'Explore Our Products', href: '/global-trade/' },
    secondaryCta: { label: 'Get a Wholesale Quote', href: '/contact/#enquiry' },
  },
  {
    id: 'agricultural-produce',
    eyebrow: '04 · Premium Agricultural Produce',
    shortLabel: 'Fresh Produce',
    heading: 'Fresh from the Fields.\nNaturally Exceptional.',
    description:
      'Discover our carefully sourced onions, garlic and ginger, supplied to wholesalers, distributors and businesses with a commitment to freshness and quality.',
    products: ['Red Onions', 'Garlic', 'Fresh Ginger'],
    image: '/images/hero/agricultural-produce.webp',
    alt: 'Fresh red onions with exposed layers, whole garlic bulbs with peeled cloves, and raw ginger roots styled on dark rustic wood with warm golden lighting',
    objectPosition: 'object-[78%_center] sm:object-[72%_center] lg:object-right',
    primaryCta: {
      label: 'Explore Agricultural Products',
      href: '/products/agricultural-products/',
    },
    secondaryCta: {
      label: 'Request a Wholesale Quote',
      href: '/contact/?category=Fresh%20Agricultural%20Products#enquiry',
    },
  },
  {
    id: 'seasonal-fruits',
    eyebrow: '05 · Fresh Seasonal Fruits',
    shortLabel: 'Seasonal Fruits',
    heading: 'Nature’s Finest.\nFreshness in Every Bite.',
    description:
      'Experience the natural richness of premium seasonal mangoes and pomegranates, carefully sourced for wholesale supply and distribution.',
    products: ['Mangoes', 'Pomegranates'],
    image: '/images/hero/seasonal-fruits.webp',
    alt: 'Ripe golden mangoes with sliced golden flesh and deep-red open pomegranates revealing ruby seeds on dark slate with tropical green leaves',
    objectPosition: 'object-[78%_center] sm:object-[72%_center] lg:object-right',
    primaryCta: {
      label: 'Explore Seasonal Fruits',
      href: '/products/seasonal-fruits/',
    },
    secondaryCta: {
      label: 'Request a Wholesale Quote',
      href: '/contact/?category=Seasonal%20Fruits#enquiry',
    },
  },
];

const SLIDE_DURATION_MS = 6800;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardPaused, setIsKeyboardPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 60, damping: 24, mass: 0.8 });
  const parallaxY = useSpring(rawY, { stiffness: 60, damping: 24, mass: 0.8 });

  const isPaused = isHovered || isKeyboardPaused;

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
    setIsHovered(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setIsKeyboardPaused(true);
      goTo(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setIsKeyboardPaused(true);
      goTo(activeIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const dx = endX - touchStartX.current;
    const dy = endY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    // Trigger slide change only on intentional horizontal swipe
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const activeSlide = SLIDES[activeIndex];
  const headingLines = activeSlide.heading.split('\n');
  const currentNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(SLIDES.length).padStart(2, '0');

  return (
    <section
      ref={containerRef}
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setIsKeyboardPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsKeyboardPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative min-h-[100svh] w-full overflow-hidden bg-espresso-deep flex flex-col justify-end focus:outline-none"
    >
      {/* Crossfading photographic backgrounds with slow Ken Burns zoom & subtle mouse parallax */}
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
            fetchPriority={activeIndex === 0 ? 'high' : 'low'}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={`h-full w-full object-cover ${activeSlide.objectPosition ?? 'object-center'}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric layered dark overlays for crisp left-aligned typography without hiding right-side product details */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso-deep/94 via-espresso-deep/68 to-espresso-deep/28 lg:from-espresso-deep/92 lg:via-espresso-deep/58 lg:to-espresso-deep/18"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso via-espresso-deep/35 to-espresso-deep/56 lg:via-espresso-deep/22"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_40%,rgba(201,164,92,0.11),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Slow drifting spice dust particles */}
      <SpiceParticles className="z-10 opacity-85" />

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 pb-10 sm:pt-36 sm:pb-16 lg:pb-24">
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
                className="font-serif text-[clamp(2.15rem,6vw,5.15rem)] font-medium leading-[1.05] sm:leading-[1.04] tracking-[-0.02em] text-ivory text-balance"
              >
                {headingLines.map((line, i) => (
                  <span key={`${activeSlide.id}-line-${i}`} className="block">
                    {line}
                  </span>
                ))}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28, ease: LUXURY_EASE }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ivory-muted/95"
              >
                {activeSlide.description}
              </motion.p>

              {activeSlide.products && activeSlide.products.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.72, delay: 0.34, ease: LUXURY_EASE }}
                  aria-label="Featured products in this collection"
                  className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-gold-light/95"
                >
                  {activeSlide.products.map((product, idx) => (
                    <li key={product} className="inline-flex items-center gap-2.5">
                      {idx > 0 && (
                        <span className="h-1 w-1 rounded-full bg-gold/65" aria-hidden="true" />
                      )}
                      <span>{product}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.4, ease: LUXURY_EASE }}
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
              >
                <Link
                  href={activeSlide.primaryCta.href}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 sm:gap-3 bg-gold px-5 sm:px-7 py-3.5 sm:py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-espresso-deep transition-[background-color,color,border-color] duration-300 hover:bg-gold-light text-center"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href={activeSlide.secondaryCta.href}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 sm:gap-3 border border-ivory/45 bg-espresso-deep/45 px-5 sm:px-7 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.22em] text-ivory backdrop-blur-sm transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-espresso-deep/75 hover:text-gold-light text-center"
                >
                  <span>{activeSlide.secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Controls & Editorial Progress Bars */}
        <div className="mt-14 lg:mt-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-t border-gold/20 pt-6">
          <div
            className="grid grid-cols-5 gap-3 sm:gap-5 lg:gap-7 w-full md:max-w-3xl lg:max-w-4xl"
            role="tablist"
            aria-label="Hero slides"
          >
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(idx)}
                  className="group text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/70"
                  aria-label={`View slide ${idx + 1} of ${SLIDES.length}: ${slide.shortLabel}`}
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
                    {num}
                  </p>
                  <p
                    className={`mt-1 hidden md:block font-serif text-[15px] lg:text-base truncate transition-colors ${
                      isActive ? 'text-ivory' : 'text-ivory-subtle/70 group-hover:text-ivory-muted'
                    }`}
                  >
                    {slide.shortLabel}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <p className="text-[11px] uppercase tracking-[0.24em] text-ivory-subtle" aria-live="polite">
              <span className="text-gold-light">{currentNum}</span>
              <span className="mx-1.5 text-ivory-subtle/50">/</span>
              <span>{totalNum}</span>
            </p>
            <div className="flex items-center gap-2">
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
      </div>
    </section>
  );
}
