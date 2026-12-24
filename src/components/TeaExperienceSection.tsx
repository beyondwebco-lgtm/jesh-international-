'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from './ProductCard';
import { Reveal, SplitHeading, MaskReveal } from './Reveal';

const TEA_HIGHLIGHTS = [
  '24 Premium Flavoured Tea Varieties',
  '7 Varieties of Assam Tea Leaves',
  'Carefully Selected Blends',
  'Direct Sourcing from Guwahati, Assam',
  'Wholesale Enquiries Welcome',
];

export function TeaExperienceSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const teaProducts = PRODUCTS.filter(
    (p) => p.category === 'premium-teas' || p.category === 'assam-tea'
  );

  const scrollRail = (dir: 'left' | 'right') => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: dir === 'right' ? distance : -distance, behavior: 'smooth' });
  };

  return (
    <section
      id="signature-tea"
      className="relative overflow-hidden bg-forest py-24 sm:py-32 text-ivory grain-overlay border-y border-gold/25"
    >
      {/* Subtle misty botanical background texture */}
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        <img
          src="/images/farm-assam.webp"
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-center grayscale contrast-95"
          loading="lazy"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-deep/92 via-forest/88 to-forest-deep/95"
        aria-hidden="true"
      />

      {/* Delicate rising tea steam wisps */}
      <div className="pointer-events-none absolute right-[12%] top-[10%] h-80 w-64 overflow-hidden opacity-75" style={{ contain: 'strict' }} aria-hidden="true">
        <div className="tea-steam absolute bottom-0 left-10 h-56 w-16 rounded-full bg-ivory/15 blur-2xl" />
        <div className="tea-steam-delay-1 absolute bottom-0 left-24 h-64 w-20 rounded-full bg-gold-light/12 blur-3xl" />
        <div className="tea-steam-delay-2 absolute bottom-0 left-40 h-52 w-14 rounded-full bg-ivory/12 blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        {/* Top split editorial */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                Signature Premium Tea Collection
              </p>
            </Reveal>

            <SplitHeading
              text="A World of Flavours in Every Sip"
              className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.06] text-ivory"
            />

            <Reveal delay={0.12}>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ivory-muted/95">
                Discover 24 varieties of premium flavoured teas sourced directly from a tea blender
                in Guwahati, Assam. From delicate rose and peach blends to refreshing green tea and
                aromatic masala blends, experience an extraordinary journey of flavour.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {TEA_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ivory-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-gold/50 text-gold-light">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/products/premium-teas/"
                  className="inline-flex items-center gap-2.5 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-espresso-deep transition-colors hover:bg-gold-light"
                >
                  <span>Explore Premium Teas</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products/assam-tea/"
                  className="inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs uppercase tracking-[0.2em] text-gold-light transition-colors hover:border-gold hover:text-ivory"
                >
                  <span>Assam Tea Leaves</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <MaskReveal delay={0.12}>
              <div className="relative overflow-hidden border border-gold/35 bg-forest-deep p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/tea-experience.webp"
                    alt="Steaming borosilicate glass teapot pouring Assam tea beside loose leaves, dried rose petals and peach slices"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                </div>
                <div className="flex items-center justify-between gap-4 px-2 pt-3 pb-1 text-[11px] uppercase tracking-[0.2em] text-gold-light">
                  <span>Guwahati, Assam</span>
                  <span className="text-ivory-subtle">Direct Tea Blender Sourcing</span>
                </div>
              </div>
            </MaskReveal>
          </div>
        </div>

        {/* Horizontal Editorial Card Rail */}
        <div className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-gold/20 pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold-light">
                Featured Tea Varieties
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-ivory">
                Selected Blends &amp; Assam Leaves
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail('left')}
                aria-label="Scroll tea cards left"
                className="flex h-10 w-10 items-center justify-center border border-gold/40 bg-forest-deep/60 text-ivory transition-colors hover:border-gold hover:text-gold-light cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('right')}
                aria-label="Scroll tea cards right"
                className="flex h-10 w-10 items-center justify-center border border-gold/40 bg-forest-deep/60 text-ivory transition-colors hover:border-gold hover:text-gold-light cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="no-scrollbar flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {teaProducts.map((product, index) => (
              <div
                key={product.id}
                className="w-[82vw] max-w-[390px] sm:w-[340px] lg:w-[380px] shrink-0 snap-start"
              >
                <ProductCard product={product} index={index} tone="forest" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
