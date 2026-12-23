import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Ground Spices',
  description:
    'Kashmiri chilli powder, Guntur chilli powder, and turmeric powder offering rich aroma, authentic Indian flavour, and natural sourcing with no artificial colours or preservatives.',
};

export default function GroundSpicesPage() {
  const category = getCategoryBySlug('ground-spices')!;
  return <CategoryPageTemplate category={category} />;
}
