import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import {
  SITE_CONFIG,
  BUSINESS_HIGHLIGHTS,
  BUYER_SEGMENTS,
} from '@/data/site';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { HeroSlider } from '@/components/HeroSlider';
import { TeaExperienceSection } from '@/components/TeaExperienceSection';
import { WhyChooseUsSection } from '@/components/WhyChooseUsSection';
import { SourcingJourney } from '@/components/SourcingJourney';
import { TradeMapSection } from '@/components/TradeMapSection';
import { ProductCatalogClient } from '@/components/ProductCatalogClient';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reveal, SplitHeading, MaskReveal } from '@/components/Reveal';

export default function HomePage() {
  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <HeroSlider />

      {/* 2. ABOUT JESH INTERNATIONAL */}
      <section
        id="about"
        className="relative bg-espresso py-24 sm:py-32 text-ivory grain-overlay border-t border-gold/15"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Editorial Photograph */}
            <div className="lg:col-span-6">
              <MaskReveal>
                <div className="relative overflow-hidden border border-gold/25 bg-espresso-deep p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/images/about-spices.webp"
                      alt="Hand-picked whole Indian spices including cardamom, saffron, cinnamon, star anise, and cloves in antique brass bowls on dark espresso slate"
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/75 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-2 pt-4 pb-1 text-[11px] uppercase tracking-[0.22em] text-gold-light">
                    <span>Tumkur · Karnataka · India</span>
                    <span className="text-ivory-subtle">From Farm to Family</span>
                  </div>
                </div>
              </MaskReveal>
            </div>

            {/* Editorial Text */}
            <div className="lg:col-span-6 space-y-6 lg:pl-6">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  About {SITE_CONFIG.name}
                </p>
              </Reveal>

              <SplitHeading
                text="Naturally Sourced. Authentically Indian."
                className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.06] text-ivory"
              />

              <Reveal delay={0.12}>
                <div className="space-y-4 text-base leading-relaxed text-ivory-muted/90">
                  <p>
                    JESH INTERNATIONAL, founded by {SITE_CONFIG.proprietor}, is dedicated to
                    bringing the authentic flavours and natural richness of Indian spices, premium
                    teas and agricultural products to customers.
                  </p>
                  <p>
                    With three years of market experience, we supply carefully sourced products
                    across Karnataka, Andhra Pradesh, Rajasthan and other markets.
                  </p>
                  <p>
                    Our passion is to bring the finest and most authentic flavours from farms to
                    families, with a commitment to quality and natural goodness.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <blockquote className="border-l-2 border-gold pl-6 py-2">
                  <p className="font-serif text-2xl sm:text-3xl italic text-gold-light">
                    “{SITE_CONFIG.secondaryTagline}”
                  </p>
                  <footer className="mt-2 text-[11px] uppercase tracking-[0.22em] text-ivory-subtle">
                    Our Founding Slogan
                  </footer>
                </blockquote>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="pt-2">
                  <Link
                    href="/about/"
                    className="group inline-flex items-center gap-3 border border-gold/60 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-gold-light transition-all duration-300 hover:bg-gold hover:text-espresso-deep"
                  >
                    <span>Discover Our Story</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* 5 Business Highlights */}
          <div className="mt-20 grid grid-cols-1 gap-px bg-gold/20 sm:grid-cols-2 lg:grid-cols-5 border border-gold/20">
            {BUSINESS_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06} className="bg-espresso-deep/95 p-6 sm:p-7">
                <p className="font-serif text-3xl sm:text-4xl text-gold-light">
                  {item.value}
                  <span className="text-lg text-ivory-muted/85">{item.suffix}</span>
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-ivory">
                  {item.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ivory-subtle">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES OVERVIEW & FILTERABLE CATALOGUE */}
      <section
        id="products"
        className="relative bg-espresso-deep py-24 sm:py-32 text-ivory grain-overlay border-t border-gold/15"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
            <div className="max-w-2xl">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light mb-4">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  Curated Trade Catalogue
                </p>
              </Reveal>
              <SplitHeading
                text="Our Product Collection"
                className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.06] text-ivory"
              />
            </div>
            <Reveal delay={0.14} className="max-w-md space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-ivory-muted/85">
                Explore seven carefully curated categories — from Kerala whole spices and ground
                chillies to 24 flavoured teas, Assam leaves, agricultural produce, seasonal fruits,
                and cashew nuts.
              </p>
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs uppercase tracking-[0.2em] text-gold-light hover:border-gold hover:text-ivory transition-colors"
              >
                <span>Open Full Catalogue Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          {/* 7 Category quick cards strip */}
          <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={category.route}
                className="group relative overflow-hidden border border-gold/20 bg-espresso-surface transition-colors hover:border-gold/65"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={category.heroImage}
                    alt={category.heroAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/90 via-espresso-deep/35 to-transparent" />
                </div>
                <div className="p-3">
                  <p className="font-serif text-base leading-tight text-ivory group-hover:text-gold-light transition-colors">
                    {category.shortName}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <ProductCatalogClient initialFilter="whole-spices" />
        </div>
      </section>

      {/* 4. SIGNATURE PREMIUM TEA SECTION */}
      <TeaExperienceSection />

      {/* 5. WHY CHOOSE US */}
      <WhyChooseUsSection />

      {/* 6. FROM FARM TO FAMILY JOURNEY */}
      <SourcingJourney />

      {/* 7. DOMESTIC & PLANNED INTERNATIONAL TRADE MAP */}
      <TradeMapSection />

      {/* 8. PROPRIETOR SECTION */}
      <section className="relative bg-espresso py-24 sm:py-32 text-ivory grain-overlay border-t border-gold/15">
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  Leadership Note
                </p>
              </Reveal>

              <SplitHeading
                text="A Passion for Authenticity"
                className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.06] text-ivory"
              />

              <Reveal delay={0.12}>
                <p className="max-w-2xl font-serif text-xl sm:text-2xl leading-relaxed text-ivory-muted/95 italic">
                  “Our vision is to share the richness of authentic Indian spices and premium teas
                  with families and businesses across India and beyond. Through natural sourcing and
                  a commitment to quality, we aim to build lasting relationships with our customers
                  and trade partners.”
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="pt-4 border-t border-gold/20 max-w-md space-y-2">
                  <p className="font-serif text-2xl sm:text-3xl text-gold-light">
                    {SITE_CONFIG.proprietor}
                  </p>
                  <p className="text-xs uppercase tracking-[0.24em] text-ivory-subtle">
                    {SITE_CONFIG.proprietorRole}
                  </p>
                  <p className="pt-3 text-[11px] uppercase tracking-[0.34em] text-gold">
                    “{SITE_CONFIG.primaryTagline}”
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <MaskReveal delay={0.12}>
                <div className="overflow-hidden border border-gold/30 bg-espresso-deep p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/images/proprietor-editorial.webp"
                      alt="Antique brass mortar and pestle surrounded by whole cardamom, cinnamon, cloves, dried rose petals and loose Assam tea on dark wood"
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/65 via-transparent to-transparent" />
                  </div>
                </div>
              </MaskReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WHOLESALE ENQUIRY SECTION */}
      <section
        id="enquiry"
        className="relative bg-espresso-deep py-24 sm:py-32 text-ivory grain-overlay border-t border-gold/20"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light mb-4">
                  <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                  Wholesale &amp; Trade Desk
                </p>
                <SplitHeading
                  text="Partner With JESH International"
                  className="font-serif text-[clamp(2.3rem,4.2vw,3.7rem)] leading-[1.08] text-ivory"
                />
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-ivory-muted/88">
                  Submit your product requirements and location below. Our enquiry form prepares a
                  structured message ready to send directly through WhatsApp once our official
                  business number is connected.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold mb-3">
                    We Supply &amp; Welcome Enquiries From
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUYER_SEGMENTS.map((segment) => (
                      <span
                        key={segment}
                        className="border border-gold/28 bg-espresso-surface/80 px-3 py-1.5 text-xs text-ivory-muted"
                      >
                        {segment}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="border border-gold/22 bg-espresso-surface/65 p-6 space-y-3">
                  <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-light">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    Registered Business Address
                  </p>
                  <address className="not-italic text-sm leading-relaxed text-ivory-muted/88">
                    {SITE_CONFIG.address.line1}
                    <br />
                    {SITE_CONFIG.address.line2}
                    <br />
                    {SITE_CONFIG.address.line3}
                    <br />
                    {SITE_CONFIG.address.cityStatePin}
                  </address>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 border border-gold/25 bg-espresso-surface/75 p-6 sm:p-10">
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
