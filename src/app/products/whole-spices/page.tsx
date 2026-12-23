import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Whole Spices',
  description:
    'Cardamom, cinnamon, cloves, mace, whole black pepper, stone flower, Kashmiri chilli, Guntur chilli, and raw turmeric fingers — sourced from Kerala and Northeast India.',
};

export default function WholeSpicesPage() {
  const category = getCategoryBySlug('whole-spices')!;
  return <CategoryPageTemplate category={category} />;
}
