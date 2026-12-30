import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Premium Flavoured Teas',
  description:
    '9 varieties of premium flavoured teas, green teas, and Assam CTC & masala blends sourced directly from a tea blender in Guwahati, Assam.',
};

export default function PremiumTeasPage() {
  const category = getCategoryBySlug('premium-teas')!;
  return <CategoryPageTemplate category={category} tone="forest" />;
}
