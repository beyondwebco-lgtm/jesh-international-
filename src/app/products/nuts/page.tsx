import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Nuts',
  description:
    'Creamy-ivory whole Indian cashew nuts supplied by JESH INTERNATIONAL for retail, culinary, hospitality, and wholesale buyers.',
};

export default function NutsPage() {
  const category = getCategoryBySlug('nuts')!;
  return <CategoryPageTemplate category={category} />;
}
