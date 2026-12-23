import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { PageHeader } from '@/components/PageHeader';
import { ProductCatalogClient } from '@/components/ProductCatalogClient';

export const metadata: Metadata = {
  title: 'Our Products',
  description:
    'Browse all seven product categories from JESH INTERNATIONAL: Whole Spices, Ground Spices, Premium Flavoured Teas, Assam Tea Leaves, Fresh Agricultural Products, Seasonal Fruits, and Nuts.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Complete Product Portfolio"
        title="Our Products"
        description="Explore seven carefully sourced categories spanning Indian whole and ground spices, 24 premium flavoured teas, 7 varieties of Assam tea leaves, fresh agricultural produce, seasonal fruits, and cashew nuts."
        image="/images/hero-spices.webp"
        imageAlt="Curated Indian spices on dark rustic wood"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our Products' }]}
      />

      <section className="relative bg-espresso py-20 sm:py-28 text-ivory grain-overlay">
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          {/* Category cards overview */}
          <div className="mb-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={category.route}
                className="group flex flex-col overflow-hidden border border-gold/22 bg-espresso-surface transition-colors hover:border-gold/65"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={category.heroImage}
                    alt={category.heroAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/85 via-espresso-deep/20 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold/85">
                      {category.originNote ?? 'Explore Category'}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl text-ivory group-hover:text-gold-light transition-colors">
                      {category.name}
                    </h2>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold-light">
                    <span>View Category</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <ProductCatalogClient initialFilter="all" />
        </div>
      </section>
    </>
  );
}
