import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';

interface BrandMarkProps {
  compact?: boolean;
  variant?: 'nav' | 'full';
}

export function BrandMark({ compact = false, variant = 'nav' }: BrandMarkProps) {
  if (variant === 'full') {
    return (
      <Link
        href="/"
        className="group inline-block shrink-0"
        aria-label="JESH INTERNATIONAL — From Farm to Family"
      >
        <img
          src="/images/jesh-logo-full.png"
          alt="JESH INTERNATIONAL — From Farm to Family"
          className="h-auto w-[196px] sm:w-[220px] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 shrink-0"
      aria-label="JESH INTERNATIONAL Home"
    >
      <img
        src="/images/jesh-mark.png"
        alt=""
        aria-hidden="true"
        className="h-11 w-11 sm:h-12 sm:w-12 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[17px] sm:text-[19px] tracking-[0.2em] text-ivory transition-colors duration-300 group-hover:text-gold-light whitespace-nowrap">
          {SITE_CONFIG.name}
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] uppercase tracking-[0.34em] text-gold/90 whitespace-nowrap">
            {SITE_CONFIG.primaryTagline}
          </span>
        )}
      </span>
    </Link>
  );
}
