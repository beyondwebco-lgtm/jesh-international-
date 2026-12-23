import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Information"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.name} handles enquiry details submitted through this static informational website.`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="bg-espresso py-20 sm:py-24 text-ivory">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 space-y-10 text-sm sm:text-base leading-relaxed text-ivory-muted/90">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Last Updated: December 2026</p>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">1. Static Website Architecture</h2>
            <p>
              This website for {SITE_CONFIG.name} is hosted as a static site without user accounts,
              authentication, backend databases, or server-side form storage. Details entered into
              the enquiry form remain within your browser until you choose to copy or send them via
              WhatsApp once the official contact number is enabled.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">2. Information You Choose to Share</h2>
            <p>
              When contacting us about wholesale orders, product information, or potential trade
              partnerships, you may voluntarily share your name, company name, phone number, email
              address, location, product category, required quantity, and message. Any information
              sent directly to {SITE_CONFIG.name} through external channels (such as WhatsApp or
              email) is used solely to respond to your enquiry.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">3. Third-Party Links</h2>
            <p>
              Our site may link to external services such as Google Maps for viewing our business
              address or WhatsApp for initiating enquiries. Those platforms operate under their own
              privacy policies and terms of service.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl text-ivory">4. Contact</h2>
            <p>
              For questions regarding this policy, please write to {SITE_CONFIG.name} at our
              registered business address:
            </p>
            <address className="not-italic border-l-2 border-gold pl-5 py-1 text-ivory">
              {SITE_CONFIG.address.full}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
