'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '@/data/products';
import { LUXURY_EASE } from './Reveal';

interface ProductCardProps {
  product: ProductItem;
  index?: number;
  tone?: 'espresso' | 'forest';
}

export function ProductCard({ product, index = 0, tone = 'espresso' }: ProductCardProps) {
  const enquiryHref = `/contact/?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(
    product.categoryLabel
  )}#enquiry`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.35), ease: LUXURY_EASE }}
      className={`group flex h-full flex-col overflow-hidden border transition-colors duration-500 ${
        tone === 'forest'
          ? 'border-gold/25 bg-forest-deep/75 hover:border-gold/65'
          : 'border-gold/18 bg-espresso-surface/90 hover:border-gold/55'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso-deep">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso-deep/75 via-transparent to-espresso-deep/15" />
        <span className="absolute top-3.5 left-3.5 border border-gold/40 bg-espresso-deep/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light">
          {product.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        {product.originTag && (
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold/80 mb-2">
            {product.originTag}
          </p>
        )}

        <h3 className="font-serif text-2xl leading-snug text-ivory transition-colors duration-300 group-hover:text-gold-light">
          {product.name}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory-muted/82">
          {product.shortDescription}
        </p>

        <div className="mt-6 pt-4 border-t border-gold/15 flex items-center justify-between">
          <Link
            href={enquiryHref}
            className="inline-flex w-full items-center justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-gold-light transition-colors duration-300 hover:text-gold"
          >
            <span>Enquire Now</span>
            <span className="flex h-8 w-8 items-center justify-center border border-gold/40 transition-all duration-300 group-hover:bg-gold group-hover:text-espresso-deep">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
