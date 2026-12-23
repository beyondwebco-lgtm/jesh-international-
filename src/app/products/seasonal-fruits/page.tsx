import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Seasonal Fruits',
  description:
    'Seasonal Indian mangoes and pomegranates selected for natural sweetness, rich appearance, and wholesale trade supply.',
};

export default function SeasonalFruitsPage() {
  const category = getCategoryBySlug('seasonal-fruits')!;
  return <CategoryPageTemplate category={category} />;
}
