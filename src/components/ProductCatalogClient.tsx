'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type CategorySlug,
} from '@/data/products';
import { ProductCard } from './ProductCard';

interface ProductCatalogClientProps {
  initialFilter?: 'all' | CategorySlug;
  showCategoryLinks?: boolean;
}

export function ProductCatalogClient({
  initialFilter = 'all',
  showCategoryLinks = true,
}: ProductCatalogClientProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | CategorySlug>(initialFilter);

  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  const activeCategoryMeta =
    activeFilter === 'all'
      ? null
      : PRODUCT_CATEGORIES.find((c) => c.slug === activeFilter) ?? null;

  return (
    <div className="space-y-12">
      {/* Category Filter Tabs */}
      <div className="border-b border-gold/20">
        <div
          className="no-scrollbar flex items-center gap-2 sm:gap-6 overflow-x-auto pb-px"
          role="tablist"
          aria-label="Product categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`relative shrink-0 whitespace-nowrap px-2 py-4 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
              activeFilter === 'all' ? 'text-gold-light' : 'text-ivory-subtle hover:text-ivory'
            }`}
          >
            All Products
            {activeFilter === 'all' && (
              <motion.span
                layoutId="catalog-tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </button>

          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = activeFilter === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category.slug)}
                className={`relative shrink-0 whitespace-nowrap px-2 py-4 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isSelected ? 'text-gold-light' : 'text-ivory-subtle hover:text-ivory'
                }`}
              >
                {category.shortName}
                {isSelected && (
                  <motion.span
                    layoutId="catalog-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Editorial Note */}
      {activeCategoryMeta && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border border-gold/20 bg-espresso-surface/70 p-6">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
              {activeCategoryMeta.originNote ?? activeCategoryMeta.eyebrow}
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-ivory">
              {activeCategoryMeta.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory-muted/85">
              {activeCategoryMeta.description}
            </p>
          </div>
          {showCategoryLinks && (
            <Link
              href={activeCategoryMeta.route}
              className="inline-flex shrink-0 items-center gap-2 border border-gold/55 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold hover:text-espresso-deep"
            >
              <span>Dedicated Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}

      {/* Results count */}
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-ivory-subtle">
        <span>
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'listing' : 'listings'}
        </span>
        <span className="hidden sm:inline">Wholesale &amp; Retail Enquiries Welcome</span>
      </div>

      {/* Product Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </motion.div>
    </div>
  );
}
