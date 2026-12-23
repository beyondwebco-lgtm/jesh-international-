import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 shrink-0" aria-label="JESH INTERNATIONAL Home">
      <span className="relative flex h-10 w-10 items-center justify-center border border-gold/55 bg-espresso-deep/60 transition-colors duration-500 group-hover:border-gold">
        <svg viewBox="0 0 36 36" className="h-7 w-7 text-gold" fill="none" aria-hidden="true">
          <path
            d="M18 4C18 4 21 9.5 18 14C15 9.5 18 4 18 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M18 14C13.5 12 9 14 7.5 18.5C12 18.5 15.5 17 18 14Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M18 14C22.5 12 27 14 28.5 18.5C24 18.5 20.5 17 18 14Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <text
            x="18"
            y="29"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="11"
            letterSpacing="1.6"
          >
            JI
          </text>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[17px] sm:text-[19px] tracking-[0.2em] text-ivory transition-colors duration-300 group-hover:text-gold-light whitespace-nowrap">
          {SITE_CONFIG.name}
        </span>
        {!compact && (
          <span className="mt-1 text-[9px] uppercase tracking-[0.34em] text-gold/85 whitespace-nowrap">
            {SITE_CONFIG.primaryTagline}
          </span>
        )}
      </span>
    </Link>
  );
}
