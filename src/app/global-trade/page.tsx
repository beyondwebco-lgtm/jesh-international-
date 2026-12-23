import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { SITE_CONFIG, BUYER_SEGMENTS } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { TradeMapSection } from '@/components/TradeMapSection';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Global Trade',
  description:
    'Currently supplying across Karnataka, Andhra Pradesh, and Rajasthan, with planned international expansion to UAE (Dubai), Qatar, Kuwait, and Malaysia.',
};

export default function GlobalTradePage() {
  return (
    <>
      <PageHeader
        eyebrow="Domestic Supply & Future Horizon"
        title="Global Trade"
        description="Operating today across Karnataka, Andhra Pradesh, and Rajasthan, with planned international expansion into UAE – Dubai, Qatar, Kuwait, and Malaysia."
        image="/images/hero-trade.webp"
        imageAlt="Jute sacks and antique brass bowls filled with whole Indian spices"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Global Trade' }]}
      />

      <TradeMapSection standalone />

      <section className="relative bg-espresso py-20 sm:py-28 text-ivory grain-overlay border-t border-gold/15">
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Active Domestic */}
            <Reveal>
              <div className="h-full border border-forest-light/65 bg-forest-deep/45 p-8 sm:p-10 space-y-6">
                <div className="inline-flex items-center gap-2 border border-forest-light bg-forest/55 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-ivory">
                  <MapPin className="h-3.5 w-3.5 text-gold-light" />
                  <span>Active Domestic Supply</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-ivory">
                  Serving Indian Markets Today
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ivory-muted/88">
                  With three years of market experience, JESH INTERNATIONAL actively supplies
                  spices, teas, agricultural products, seasonal fruits, and cashew nuts across the
                  following domestic states:
                </p>
                <div className="space-y-4 pt-2">
                  {SITE_CONFIG.domesticMarkets.map((market) => (
                    <div key={market.name} className="border-t border-gold/15 pt-4">
                      <h3 className="font-serif text-2xl text-ivory">{market.name}</h3>
                      <p className="mt-1 text-sm text-ivory-muted/80">{market.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Planned International */}
            <Reveal delay={0.1}>
              <div className="h-full border border-gold/40 bg-espresso-surface/85 p-8 sm:p-10 space-y-6">
                <div className="inline-flex items-center gap-2 border border-gold/55 bg-gold/12 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  <Compass className="h-3.5 w-3.5 text-gold-light" />
                  <span>Planned International Expansion</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-ivory">
                  Future Target Destinations
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ivory-muted/88">
                  The countries listed below represent <strong className="text-gold-light font-medium">planned expansion markets</strong>{' '}
                  rather than existing export markets. We invite early conversations with importers
                  and distributors interested in future partnerships.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {SITE_CONFIG.plannedInternationalMarkets.map((market) => (
                    <div key={market.name} className="border border-gold/25 bg-espresso-deep/70 p-5">
                      <h3 className="font-serif text-2xl text-gold-light">{market.name}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted/80">
                        {market.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16">
            <div className="border border-gold/28 bg-espresso-deep/85 p-8 sm:p-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <p className="text-[11px] uppercase tracking-[0.26em] text-gold">Trade Partners</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-ivory">
                  Become Our International Trade Partner
                </h2>
                <div className="flex flex-wrap gap-2 pt-1">
                  {BUYER_SEGMENTS.map((seg) => (
                    <span
                      key={seg}
                      className="border border-gold/22 bg-espresso-surface px-3 py-1 text-xs text-ivory-muted"
                    >
                      {seg}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/contact/?intent=international#enquiry"
                className="inline-flex shrink-0 items-center gap-2.5 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-espresso-deep transition-colors hover:bg-gold-light"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
