import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { PRODUCT_CATEGORIES } from '@/data/products';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/about/',
    '/products/',
    '/global-trade/',
    '/contact/',
    '/privacy-policy/',
    '/terms-and-conditions/',
  ];

  const categoryRoutes = PRODUCT_CATEGORIES.map((category) => category.route);
  const lastModified = new Date('2026-12-23');

  return [...staticRoutes, ...categoryRoutes].map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route.startsWith('/products/') ? 0.85 : 0.75,
  }));
}
