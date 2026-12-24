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
      className="group inline-flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0"
      aria-label="JESH INTERNATIONAL Home"
    >
      <img
        src="/images/jesh-mark.png"
        alt=""
        aria-hidden="true"
        className="h-9 w-9 sm:h-11 sm:w-11 xl:h-12 xl:w-12 shrink-0 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none min-w-0">
        <span className="font-serif text-[14px] min-[390px]:text-[16px] sm:text-[18px] xl:text-[19px] tracking-[0.13em] sm:tracking-[0.2em] text-ivory transition-colors duration-300 group-hover:text-gold-light whitespace-nowrap">
          {SITE_CONFIG.name}
        </span>
        {!compact && (
          <span className="mt-1 text-[8px] sm:text-[9px] uppercase tracking-[0.22em] sm:tracking-[0.34em] text-gold/90 whitespace-nowrap">
            {SITE_CONFIG.primaryTagline}
          </span>
        )}
      </span>
    </Link>
  );
}
