import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Premium Flavoured Teas',
  description:
    '24 varieties of premium flavoured teas sourced directly from a tea blender in Guwahati, Assam — including Peach Tea, Refreshing Green Tea, Masala Blend Tea, and Rose Tea.',
};

export default function PremiumTeasPage() {
  const category = getCategoryBySlug('premium-teas')!;
  return <CategoryPageTemplate category={category} tone="forest" />;
}
