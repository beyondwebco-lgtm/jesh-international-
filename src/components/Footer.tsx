import Link from 'next/link';
import { MapPin, ArrowUpRight, Mail, Phone, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppEnquiryUrl } from '@/data/site';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { BrandMark } from './BrandMark';

export function Footer() {
  const floatingWhatsApp = buildWhatsAppEnquiryUrl(
    'Hello JESH INTERNATIONAL, I would like to enquire about your spices, teas, and wholesale supply.'
  );

  return (
    <>
      <footer className="relative bg-espresso-deep border-t border-gold/20 text-ivory grain-overlay">
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-20 pb-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-16 border-b border-gold/15">
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-6">
              <BrandMark variant="full" />
              <p className="max-w-sm text-sm leading-relaxed text-ivory-muted/85">
                Dedicated to bringing authentic Indian spices, 9 varieties of premium flavoured teas,
                and carefully selected agricultural products from farm to family.
              </p>
              <div className="space-y-1.5">
                <p className="font-serif text-lg italic text-gold-light">
                  “{SITE_CONFIG.secondaryTagline}”
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-ivory-muted/75">
                  {SITE_CONFIG.visionTagline}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center border border-gold/30 bg-espresso-light/60 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-gold-light">
                  Est. {SITE_CONFIG.experienceYears} Years Experience
                </span>
                <span className="inline-flex items-center border border-forest-light/60 bg-forest/35 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
                  Wholesale & Trade
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-5">
              <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.24em] text-gold">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory-muted/80 transition-colors hover:text-gold-light"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Categories */}
            <div className="lg:col-span-3 space-y-5">
              <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.24em] text-gold">
                Product Categories
              </h3>
              <ul className="space-y-3">
                {PRODUCT_CATEGORIES.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={category.route}
                      className="text-sm text-ivory-muted/80 transition-colors hover:text-gold-light"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address & Contact */}
            <div className="lg:col-span-3 space-y-5">
              <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.24em] text-gold">
                Business Address
              </h3>
              <address className="not-italic flex items-start gap-3 text-sm leading-relaxed text-ivory-muted/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {SITE_CONFIG.address.line1}
                  <br />
                  {SITE_CONFIG.address.line2}
                  <br />
                  {SITE_CONFIG.address.line3}
                  <br />
                  {SITE_CONFIG.address.cityStatePin}
                </span>
              </address>

              {SITE_CONFIG.contact.phoneDisplay && (
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneDisplay.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-sm text-ivory-muted/85 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              )}

              {SITE_CONFIG.contact.email && (
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3 text-sm text-ivory-muted/85 transition-colors hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              )}

              <div className="pt-2">
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-gold/50 pb-1 text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:border-gold hover:text-gold-light"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="pt-1 text-xs text-ivory-subtle leading-relaxed">
                Proprietor: {SITE_CONFIG.proprietor}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col gap-5 pt-8 md:flex-row md:items-center md:justify-between text-xs text-ivory-subtle">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <p>{SITE_CONFIG.copyright}</p>
              <div className="flex items-center gap-5">
                <Link href="/privacy-policy/" className="transition-colors hover:text-gold-light">
                  Privacy Policy
                </Link>
                <span className="h-3 w-px bg-gold/25" aria-hidden="true" />
                <Link href="/terms-and-conditions/" className="transition-colors hover:text-gold-light">
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
            <p className="text-ivory-subtle/90">{SITE_CONFIG.developerCredit}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button renders strictly once configured in src/data/site.ts */}
      {floatingWhatsApp && (
        <a
          href={floatingWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with JESH INTERNATIONAL"
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 bg-forest text-ivory shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 hover:bg-forest-light"
        >
          <MessageCircle className="h-6 w-6 text-gold-light" />
        </a>
      )}
    </>
  );
}
