import type { Metadata } from 'next';
import { SITE_CONFIG, BUSINESS_HIGHLIGHTS } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { FounderSection } from '@/components/FounderSection';
import { WhyChooseUsSection } from '@/components/WhyChooseUsSection';
import { SourcingJourney } from '@/components/SourcingJourney';
import { Reveal, MaskReveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about JESH INTERNATIONAL, founded by Mrs. Sheela Jeremiah. With 3 years of market experience, we bring naturally sourced Indian spices, premium Assam teas, and agricultural products from farm to family.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`About ${SITE_CONFIG.name}`}
        title="Naturally Sourced. Authentically Indian."
        description="Founded by Mrs. Sheela Jeremiah, JESH INTERNATIONAL brings the authentic flavours and natural richness of Indian spices, premium teas, and agricultural products From Farms to Families."
        image="/images/farm-kerala.webp"
        imageAlt="Misty Kerala spice plantation at sunrise"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />

      <section className="relative bg-espresso py-20 sm:py-28 text-ivory grain-overlay">
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <MaskReveal>
                <div className="overflow-hidden border border-gold/25 bg-espresso-deep p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/images/about-spices.webp"
                      alt="Whole Indian spices in hammered antique brass bowls on dark espresso slate"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </MaskReveal>
            </div>
            <div className="lg:col-span-6 space-y-6 lg:pl-6">
              <Reveal>
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold-light">Our Story</p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-ivory leading-tight">
                  Three Years of Honest Sourcing &amp; Trade
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-ivory-muted/90">
                  <p>
                    JESH INTERNATIONAL, founded by {SITE_CONFIG.proprietor}, is dedicated to
                    bringing the authentic flavours and natural richness of Indian spices, premium
                    teas, and agricultural products to customers. We bring an aromatic blend of
                    quintessential Indian spices that are sourced naturally — with{' '}
                    <strong className="font-semibold text-gold-light">
                      NO artificial flavors, colors, or preservatives.
                    </strong>
                  </p>
                  <p>
                    With three years of market experience, we supply carefully sourced products
                    across Karnataka, Andhra Pradesh, Rajasthan and other markets.
                  </p>
                  <p>
                    Our spice portfolio highlights whole and ground spices sourced from renowned
                    Indian origins including Kerala and Northeast India, while our tea range
                    includes 9 varieties of premium flavoured teas sourced directly from a tea
                    blender in Guwahati, Assam.
                  </p>
                </div>
                <blockquote className="mt-8 border-l-2 border-gold pl-6 py-2">
                  <p className="font-serif text-2xl sm:text-3xl italic text-gold-light">
                    “{SITE_CONFIG.secondaryTagline}”
                  </p>
                  <footer className="mt-2 text-[11px] uppercase tracking-[0.22em] text-ivory-subtle">
                    {SITE_CONFIG.primaryTagline}
                  </footer>
                </blockquote>
              </Reveal>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-px bg-gold/20 min-[480px]:grid-cols-2 lg:grid-cols-5 border border-gold/20">
            {BUSINESS_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.05} className="bg-espresso-deep p-7">
                <p className="font-serif text-3xl sm:text-4xl text-gold-light">
                  {item.value}
                  <span className="text-lg text-ivory-muted/85">{item.suffix}</span>
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-ivory">
                  {item.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ivory-subtle">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder & Proprietor Section (expanded biography) */}
      <FounderSection expanded />

      <WhyChooseUsSection />
      <SourcingJourney />
    </>
  );
}
