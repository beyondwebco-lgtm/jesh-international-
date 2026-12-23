import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  getProductsByCategory,
  type ProductCategory,
} from '@/data/products';
import { PageHeader } from './PageHeader';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

export function CategoryPageTemplate({
  category,
  tone = 'espresso',
}: {
  category: ProductCategory;
  tone?: 'espresso' | 'forest';
}) {
  const products = getProductsByCategory(category.slug);
  const otherCategories = PRODUCT_CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <>
      <PageHeader
        eyebrow={category.eyebrow}
        title={category.name}
        description={category.description}
        image={category.heroImage}
        imageAlt={category.heroAlt}
        tone={tone}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Products', href: '/products/' },
          { label: category.name },
        ]}
      />

      <section
        className={`relative py-20 sm:py-28 grain-overlay ${
          tone === 'forest' ? 'bg-forest text-ivory' : 'bg-espresso text-ivory'
        }`}
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          {/* Category highlights bar */}
          <Reveal>
            <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center border border-gold/25 bg-espresso-deep/55 p-6 sm:p-8">
              <div className="lg:col-span-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
                  Origin &amp; Supply Note
                </p>
                <p className="mt-2 font-serif text-2xl text-ivory">
                  {category.originNote ?? 'Authentic Indian Sourcing'}
                </p>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {category.highlights.map((note) => (
                  <div key={note} className="flex items-start gap-2.5 text-sm text-ivory-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-gold/50 text-gold-light">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Products grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                tone={tone === 'forest' ? 'forest' : 'espresso'}
              />
            ))}
          </div>

          {/* Dedicated tea note for Premium Flavoured Teas */}
          {category.slug === 'premium-teas' && (
            <Reveal className="mt-14">
              <div className="border border-gold/35 bg-forest-deep/85 p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-gold-light mb-2">
                    Complete Collection Notice
                  </p>
                  <h2 className="font-serif text-3xl text-ivory">
                    24 Premium Flavoured Tea Varieties Available
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-ivory-muted/90">
                    Four signature blends are highlighted above alongside our additional varieties
                    entry. Enquire directly with JESH INTERNATIONAL to receive details on the full
                    assortment of 24 flavoured teas sourced from Guwahati, Assam.
                  </p>
                </div>
                <Link
                  href={`/contact/?category=${encodeURIComponent(category.name)}#enquiry`}
                  className="inline-flex shrink-0 items-center gap-2 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-espresso-deep transition-colors hover:bg-gold-light"
                >
                  <span>Request Tea List</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          )}

          {/* Dedicated leaf note for Assam Tea */}
          {category.slug === 'assam-tea' && (
            <Reveal className="mt-14">
              <div className="border border-gold/35 bg-forest-deep/85 p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-gold-light mb-2">
                    Direct Guwahati Sourcing
                  </p>
                  <h2 className="font-serif text-3xl text-ivory">
                    Seven Varieties of Assam Tea Leaves
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-ivory-muted/90">
                    All seven varieties of Assam tea leaves are sourced directly from Guwahati,
                    Assam and are available for wholesale trade enquiries. Please reach out for
                    current leaf availability and buyer details.
                  </p>
                </div>
                <Link
                  href={`/contact/?category=${encodeURIComponent(category.name)}#enquiry`}
                  className="inline-flex shrink-0 items-center gap-2 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-espresso-deep transition-colors hover:bg-gold-light"
                >
                  <span>Enquire About Wholesale</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          )}

          {/* Wholesale CTA Banner */}
          <Reveal className="mt-20">
            <div className="border border-gold/25 bg-espresso-deep/80 p-8 sm:p-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
                  Wholesale &amp; Trade Enquiries
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
                  Interested in {category.name}?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted/85">
                  We welcome enquiries from retailers, wholesalers, distributors, supermarkets,
                  hotels, restaurants, tea specialists, and prospective international partners.
                </p>
              </div>
              <Link
                href={`/contact/?category=${encodeURIComponent(category.name)}#enquiry`}
                className="inline-flex shrink-0 items-center gap-2.5 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-espresso-deep transition-colors hover:bg-gold-light"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Explore Other Categories */}
          <div className="mt-20 pt-14 border-t border-gold/20">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold-light mb-6">
              Explore Other Categories
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherCategories.map((item) => (
                <Link
                  key={item.slug}
                  href={item.route}
                  className="group flex items-center justify-between border border-gold/18 bg-espresso-deep/55 px-6 py-5 transition-colors hover:border-gold/60"
                >
                  <div>
                    <p className="font-serif text-xl text-ivory group-hover:text-gold-light transition-colors">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-ivory-subtle">
                      {item.originNote ?? 'Explore Range'}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gold/75 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
