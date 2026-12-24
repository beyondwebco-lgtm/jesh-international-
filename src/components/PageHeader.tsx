import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Reveal, SplitHeading } from './Reveal';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs: BreadcrumbItem[];
  tone?: 'espresso' | 'forest';
}

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
  breadcrumbs,
  tone = 'espresso',
}: PageHeaderProps) {
  return (
    <section
      className={`relative overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-24 border-b border-gold/20 grain-overlay ${
        tone === 'forest' ? 'bg-forest-deep' : 'bg-espresso-deep'
      }`}
    >
      {image && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover object-center opacity-28"
          />
          <div
            className={`absolute inset-0 ${
              tone === 'forest'
                ? 'bg-gradient-to-r from-forest-deep/95 via-forest-deep/85 to-forest-deep/65'
                : 'bg-gradient-to-r from-espresso-deep/96 via-espresso-deep/84 to-espresso-deep/62'
            }`}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              tone === 'forest'
                ? 'from-forest-deep via-transparent to-espresso-deep/55'
                : 'from-espresso via-transparent to-espresso-deep/60'
            }`}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory-subtle">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {idx > 0 && <ChevronRight className="h-3 w-3 text-gold/50" aria-hidden="true" />}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-gold-light">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold-light">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <Reveal>
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-gold-light mb-4">
            <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>

        <SplitHeading
          text={title}
          as="h1"
          className="max-w-4xl font-serif text-[clamp(2.2rem,5.4vw,4.7rem)] leading-[1.06] sm:leading-[1.04] text-ivory"
        />

        <Reveal delay={0.14}>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory-muted/90">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
