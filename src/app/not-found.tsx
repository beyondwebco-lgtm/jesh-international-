import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center bg-espresso-deep px-6 pt-32 pb-20 text-center grain-overlay">
      <div className="relative z-10 max-w-xl space-y-6">
        <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Error 404</p>
        <h1 className="font-serif text-5xl sm:text-7xl text-ivory">Page Not Found</h1>
        <p className="text-base leading-relaxed text-ivory-muted/85">
          The page you are looking for may have moved or does not exist. Return to explore our
          authentic Indian spices, premium Assam teas, and agricultural products.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-espresso-deep transition-colors hover:bg-gold-light"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products/"
            className="inline-flex items-center gap-2 border border-gold/50 px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold hover:text-gold-light"
          >
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
