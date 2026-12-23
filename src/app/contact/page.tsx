import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, Phone, User } from 'lucide-react';
import { SITE_CONFIG, BUYER_SEGMENTS } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with JESH INTERNATIONAL in Tumkur, Karnataka for wholesale spices, premium Assam teas, agricultural products, and planned international trade partnerships.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Wholesale & Direct Enquiries"
        title="Contact Us"
        description="Connect with JESH INTERNATIONAL for product enquiries, wholesale supply across India, or early discussions on planned international trade partnerships."
        image="/images/farm-wholesale.webp"
        imageAlt="Heritage burlap sacks and teak trays displaying whole Indian spices"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
      />

      <section
        id="enquiry"
        className="relative bg-espresso py-20 sm:py-28 text-ivory grain-overlay"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Address & Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="border border-gold/25 bg-espresso-surface/80 p-8 space-y-6">
                  <div className="space-y-3">
                    <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold-light">
                      <MapPin className="h-4 w-4 text-gold" />
                      Business Address
                    </p>
                    <address className="not-italic text-base leading-relaxed text-ivory-muted">
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                      <br />
                      {SITE_CONFIG.address.line3}
                      <br />
                      {SITE_CONFIG.address.cityStatePin}
                    </address>
                    <a
                      href={SITE_CONFIG.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 pt-2 border-b border-gold/55 pb-1 text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:border-gold hover:text-gold-light"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="border-t border-gold/18 pt-6 space-y-3">
                    <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold-light">
                      <User className="h-4 w-4 text-gold" />
                      Proprietor
                    </p>
                    <p className="font-serif text-2xl text-ivory">{SITE_CONFIG.proprietor}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-ivory-subtle">
                      {SITE_CONFIG.name}
                    </p>
                  </div>

                  {(SITE_CONFIG.contact.phoneDisplay || SITE_CONFIG.contact.email) && (
                    <div className="border-t border-gold/18 pt-6 space-y-3">
                      {SITE_CONFIG.contact.phoneDisplay && (
                        <a
                          href={`tel:${SITE_CONFIG.contact.phoneDisplay.replace(/\s+/g, '')}`}
                          className="flex items-center gap-3 text-sm text-ivory-muted hover:text-gold-light transition-colors"
                        >
                          <Phone className="h-4 w-4 text-gold" />
                          <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                        </a>
                      )}
                      {SITE_CONFIG.contact.email && (
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="flex items-center gap-3 text-sm text-ivory-muted hover:text-gold-light transition-colors"
                        >
                          <Mail className="h-4 w-4 text-gold" />
                          <span>{SITE_CONFIG.contact.email}</span>
                        </a>
                      )}
                    </div>
                  )}

                  {!SITE_CONFIG.contact.phoneDisplay && !SITE_CONFIG.contact.email && (
                    <div className="border-t border-gold/18 pt-6">
                      <p className="text-xs leading-relaxed text-ivory-subtle">
                        Official telephone, WhatsApp, and email contact details will appear here
                        once published by {SITE_CONFIG.name}. Please use the enquiry form to
                        prepare your wholesale request.
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="border border-gold/20 bg-espresso-deep/75 p-8 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                    Enquiries Welcome From
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BUYER_SEGMENTS.map((segment) => (
                      <span
                        key={segment}
                        className="border border-gold/25 bg-espresso-surface/80 px-3 py-1.5 text-xs text-ivory-muted"
                      >
                        {segment}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="border border-gold/28 bg-espresso-surface/80 p-6 sm:p-10">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-gold mb-2">
                    Wholesale Enquiry Form
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-ivory mb-3">
                    Request a Quote
                  </h2>
                  <p className="text-sm text-ivory-muted/85 leading-relaxed mb-8">
                    Share your product interest, estimated requirement, and location. This static
                    site prepares your enquiry for direct WhatsApp messaging once the official
                    number is configured.
                  </p>
                  <EnquiryForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
