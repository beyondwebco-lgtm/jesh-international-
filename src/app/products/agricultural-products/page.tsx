import type { Metadata } from 'next';
import { getCategoryBySlug } from '@/data/products';
import { CategoryPageTemplate } from '@/components/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Fresh Agricultural Products',
  description:
    'Fresh Indian onions, garlic, and ginger supplied for retail, hospitality, and wholesale agricultural trade.',
};

export default function AgriculturalProductsPage() {
  const category = getCategoryBySlug('agricultural-products')!;
  return <CategoryPageTemplate category={category} />;
}
