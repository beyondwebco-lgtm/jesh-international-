'use client';

import { Suspense, useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from '@/data/site';

interface EnquiryFormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  location: string;
  productCategory: string;
  quantity: string;
  message: string;
}

const INITIAL_STATE: EnquiryFormState = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  location: '',
  productCategory: 'Whole Spices',
  quantity: '',
  message: '',
};

const CATEGORY_OPTIONS = [
  ...PRODUCT_CATEGORIES.map((c) => c.name),
  'Mixed Wholesale Order',
  'International Trade Partnership',
];

function EnquiryFormInner({ compact = false }: { compact?: boolean }) {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_STATE);
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const preCategory = searchParams.get('category');
    const preProduct = searchParams.get('product');
    const preIntent = searchParams.get('intent');

    setForm((prev) => ({
      ...prev,
      productCategory:
        preCategory && CATEGORY_OPTIONS.includes(preCategory)
          ? preCategory
          : preIntent === 'international'
            ? 'International Trade Partnership'
            : prev.productCategory,
      message: preProduct
        ? `I would like to enquire about ${preProduct}${preCategory ? ` (${preCategory})` : ''}. Please share details and wholesale availability.`
        : preIntent === 'international'
          ? 'We are interested in discussing a planned international trade partnership with JESH INTERNATIONAL.'
          : prev.message,
    }));
  }, [searchParams]);

  const updateField = <K extends keyof EnquiryFormState>(key: K, value: EnquiryFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const formatEnquiry = () => {
    const lines = [
      `New Wholesale Enquiry — ${SITE_CONFIG.name}`,
      '------------------------------------',
      `Full Name: ${form.fullName.trim()}`,
      form.companyName.trim() ? `Company Name: ${form.companyName.trim()}` : null,
      `Phone Number: ${form.phone.trim()}`,
      form.email.trim() ? `Email Address: ${form.email.trim()}` : null,
      `Country / State: ${form.location.trim()}`,
      `Product Category: ${form.productCategory}`,
      form.quantity.trim() ? `Required Quantity: ${form.quantity.trim()}` : null,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.location.trim()) {
      setError('Please complete your full name, phone number, and country or state.');
      return;
    }

    const formatted = formatEnquiry();
    setSubmittedMessage(formatted);
    setCopied(false);

    const waUrl = buildWhatsAppEnquiryUrl(formatted);
    if (waUrl) {
      setOpenedWhatsApp(true);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      setOpenedWhatsApp(false);
    }
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const isWhatsAppConfigured = Boolean(SITE_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, ''));

  const inputBase =
    'w-full border border-gold/25 bg-espresso-deep/75 px-4 py-3 text-base sm:text-sm text-ivory placeholder:text-ivory-subtle/60 outline-none transition-colors duration-300 focus:border-gold focus:bg-espresso-deep';
  const labelBase = 'block text-[11px] uppercase tracking-[0.2em] text-gold-light/90 mb-2';

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'sm:grid-cols-2'} gap-5`}>
        <div>
          <label htmlFor="enquiry-fullName" className={labelBase}>
            Full Name <span className="text-saffron">*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Your full name"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="enquiry-companyName" className={labelBase}>
            Company Name
          </label>
          <input
            id="enquiry-companyName"
            type="text"
            value={form.companyName}
            onChange={(e) => updateField('companyName', e.target.value)}
            placeholder="Business or store name"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelBase}>
            Phone Number <span className="text-saffron">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="Include country code if international"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelBase}>
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@company.com"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="enquiry-location" className={labelBase}>
            Country / State <span className="text-saffron">*</span>
          </label>
          <input
            id="enquiry-location"
            type="text"
            required
            value={form.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="e.g., Karnataka, India or Dubai, UAE"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="enquiry-category" className={labelBase}>
            Product Category
          </label>
          <select
            id="enquiry-category"
            value={form.productCategory}
            onChange={(e) => updateField('productCategory', e.target.value)}
            className={inputBase}
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-espresso-deep text-ivory">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-quantity" className={labelBase}>
          Required Quantity
        </label>
        <input
          id="enquiry-quantity"
          type="text"
          value={form.quantity}
          onChange={(e) => updateField('quantity', e.target.value)}
          placeholder="Indicate your estimated requirement (optional)"
          className={inputBase}
        />
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelBase}>
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tell us about your products of interest, preferred varieties, or trade requirements..."
          className={`${inputBase} resize-y`}
        />
      </div>

      {error && (
        <p role="alert" className="border border-chilli/70 bg-chilli/15 px-4 py-3 text-sm text-ivory">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-espresso-deep transition-[background-color,color] duration-300 hover:bg-gold-light cursor-pointer"
        >
          {isWhatsAppConfigured ? (
            <>
              <MessageCircle className="h-4 w-4" />
              <span>Send Enquiry via WhatsApp</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Prepare Wholesale Enquiry</span>
            </>
          )}
        </button>

        <p className="text-xs text-ivory-subtle leading-relaxed">
          {isWhatsAppConfigured
            ? 'Opens directly in WhatsApp with your details pre-filled.'
            : 'WhatsApp direct send activates once the official business number is added.'}
        </p>
      </div>

      {submittedMessage && (
        <div className="mt-6 border border-gold/40 bg-forest-deep/65 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-light">
              {openedWhatsApp
                ? 'Enquiry Opened in WhatsApp'
                : 'Enquiry Summary Ready'}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 border border-gold/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-espresso-deep cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Summary'}</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-ivory-muted border border-gold/15 bg-espresso-deep/60 p-4">
            {submittedMessage}
          </pre>
          {!isWhatsAppConfigured && (
            <p className="text-xs leading-relaxed text-ivory-muted/90">
              No placeholder contact number has been published. Once JESH INTERNATIONAL provides
              its official WhatsApp number in the site configuration, this button will launch
              WhatsApp automatically with your message pre-filled.
            </p>
          )}
        </div>
      )}
    </form>
  );
}

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  return (
    <Suspense
      fallback={
        <div className="h-96 border border-gold/20 bg-espresso-deep/40 animate-pulse" aria-hidden="true" />
      }
    >
      <EnquiryFormInner compact={compact} />
    </Suspense>
  );
}
