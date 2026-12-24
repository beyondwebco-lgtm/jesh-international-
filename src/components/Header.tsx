'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/data/site';
import { BrandMark } from './BrandMark';
import { LUXURY_EASE } from './Reveal';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/' || pathname === '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isLinkActive = (href: string) => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    const cleanHref = href.replace(/\/+$/, '') || '/';
    if (cleanHref === '/') return cleanPath === '/';
    if (cleanHref === '/products') {
      return cleanPath === '/products' || (cleanPath.startsWith('/products/') && cleanPath !== '/products/premium-teas');
    }
    return cleanPath === cleanHref;
  };

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transform-gpu transition-[background-color,border-color,padding,box-shadow] duration-500 ${
          solidHeader
            ? 'bg-espresso-deep/95 backdrop-blur-md border-b border-gold/20 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-espresso-deep/85 via-espresso-deep/35 to-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 xl:px-12">
          <BrandMark />

          {/* Desktop single-line navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-active={active}
                  className={`nav-link-underline whitespace-nowrap text-[10.5px] xl:text-[12px] uppercase tracking-[0.12em] xl:tracking-[0.18em] transition-colors duration-300 ${
                    active ? 'text-gold' : 'text-ivory/85 hover:text-ivory'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/contact/#enquiry"
              className="group inline-flex items-center gap-1.5 xl:gap-2 whitespace-nowrap border border-gold/75 bg-gold/10 px-3.5 xl:px-5 py-2 xl:py-2.5 text-[10px] xl:text-[11px] uppercase tracking-[0.15em] xl:tracking-[0.2em] text-gold-light transition-[background-color,color,border-color] duration-300 hover:bg-gold hover:text-espresso-deep"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-gold/40 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.48, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-espresso-deep px-5 sm:px-8 pt-24 pb-8 sm:pt-28 sm:pb-10 lg:hidden grain-overlay"
          >
            <nav className="relative z-10 flex flex-col gap-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => {
                const active = isLinkActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.055, duration: 0.5, ease: LUXURY_EASE }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between border-b border-gold/15 py-4 font-serif text-3xl tracking-wide transition-colors ${
                        active ? 'text-gold' : 'text-ivory/90 hover:text-gold-light'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-gold/60" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: LUXURY_EASE }}
              className="relative z-10 space-y-5"
            >
              <Link
                href="/contact/#enquiry"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-medium uppercase tracking-[0.22em] text-espresso-deep"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center text-xs tracking-[0.18em] text-ivory-subtle uppercase">
                {SITE_CONFIG.secondaryTagline}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
