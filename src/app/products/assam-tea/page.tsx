import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Assam Tea Leaves',
  description:
    'Seven varieties of Assam tea leaves sourced directly from Guwahati, Assam. Wholesale enquiries welcome for retailers, hospitality, and trade buyers.',
};

export default function AssamTeaPage() {
  const category = getCategoryBySlug('assam-tea')!;
  return <CategoryPageTemplate category={category} tone="forest" />;
}
