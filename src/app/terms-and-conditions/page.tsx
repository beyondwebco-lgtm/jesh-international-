import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms and Conditions governing use of the ${SITE_CONFIG.name} website.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description={`Terms governing the use of product information and enquiry features on the ${SITE_CONFIG.name} website.`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
      />

      <section className="bg-espresso py-20 sm:py-24 text-ivory">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 space-y-10 text-sm sm:text-base leading-relaxed text-ivory-muted/90">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Last Updated: December 2026</p>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">1. Informational Purpose</h2>
            <p>
              The content displayed on this website is provided by {SITE_CONFIG.name} for general
              informational and wholesale enquiry purposes. Displaying a product category or item
              does not constitute a binding commercial offer, price quote, or guarantee of current
              seasonal stock.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">2. Product &amp; Trade Enquiries</h2>
            <p>
              All wholesale orders, seasonal fruit availability, flavoured tea selections, Assam tea
              leaf varieties, specifications, and delivery schedules are confirmed individually
              through direct communication with {SITE_CONFIG.name}.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">3. Planned International Expansion</h2>
            <p>
              References to UAE – Dubai, Qatar, Kuwait, and Malaysia indicate planned future
              expansion markets rather than active export operations. Cross-border trade
              arrangements remain subject to direct commercial agreement and applicable import and
              export regulations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">4. Intellectual Property</h2>
            <p>
              All branding, text, layout, and original content presented on this site belong to{' '}
              {SITE_CONFIG.name} unless otherwise noted. Unauthorized reproduction or commercial
              reuse is prohibited without prior written permission.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">5. Business Details</h2>
            <p>
              Proprietor: {SITE_CONFIG.proprietor}
              <br />
              Address: {SITE_CONFIG.address.full}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
