export type CategorySlug =
  | 'whole-spices'
  | 'ground-spices'
  | 'premium-teas'
  | 'assam-tea'
  | 'agricultural-products'
  | 'seasonal-fruits'
  | 'nuts';

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  originNote?: string;
  heroImage: string;
  heroAlt: string;
  highlights: string[];
  route: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  originTag?: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'whole-spices',
    name: 'Whole Spices',
    shortName: 'Whole Spices',
    eyebrow: 'Category 01 · Whole Botanicals',
    description:
      'Aromatic whole spices prized for intact essential oils, vivid natural colour, and layered Indian flavour — sourced from Kerala and Northeast India.',
    originNote: 'Sourced from Northeast India & Nizambad',
    heroImage: '/images/prod-cardamom.webp',
    heroAlt: 'Whole green cardamom pods in a dark wooden scoop on espresso slate',
    highlights: [
      'Sourced from Northeast India & Nizambad',
      'No artificial flavours, colours, or preservatives',
      'Available for wholesale and retail trade enquiries',
    ],
    route: '/products/whole-spices/',
  },
  {
    slug: 'ground-spices',
    name: 'Ground Spices',
    shortName: 'Ground Spices',
    eyebrow: 'Category 02 · Milled Spice Powders',
    description:
      'Finely prepared single-origin chilli and turmeric powders offering rich aroma, authentic flavour, and naturally sourced culinary warmth.',
    originNote: 'Naturally sourced with authentic Indian flavour',
    heroImage: '/images/prod-kashmiri-powder.webp',
    heroAlt: 'Deep crimson Kashmiri chilli powder inside an antique brass bowl',
    highlights: [
      'Rich natural aroma and colour',
      'No artificial colours or preservatives',
      'Suitable for households, hospitality, and wholesale',
    ],
    route: '/products/ground-spices/',
  },
  {
    slug: 'premium-teas',
    name: 'Premium Flavoured Teas',
    shortName: 'Premium Teas',
    eyebrow: 'Category 03 · 24 Flavoured Varieties',
    description:
      'An expansive collection of 24 premium flavoured tea varieties, sourced directly from a dedicated tea blender in Guwahati, Assam.',
    originNote: 'Direct sourcing from Guwahati, Assam',
    heroImage: '/images/tea-experience.webp',
    heroAlt: 'Steaming glass teapot with loose Assam tea leaves, dried rose petals, and peach slices',
    highlights: [
      '24 premium flavoured tea varieties available',
      'Direct sourcing from a tea blender in Guwahati, Assam',
      'Selected signature blends plus additional flavoured varieties',
    ],
    route: '/products/premium-teas/',
  },
  {
    slug: 'assam-tea',
    name: 'Assam Tea Leaves',
    shortName: 'Assam Tea Leaves',
    eyebrow: 'Category 04 · 7 Leaf Varieties',
    description:
      'Seven varieties of Assam tea leaves sourced directly from Guwahati, Assam — curated for rich character and wholesale supply.',
    originNote: 'Direct sourcing from Guwahati, Assam',
    heroImage: '/images/prod-assam-leaves.webp',
    heroAlt: 'Twisted dark whole Assam black tea leaves in an antique brass scoop',
    highlights: [
      'Seven distinct varieties of Assam tea leaves',
      'Sourced directly from Guwahati, Assam',
      'Wholesale enquiries welcome for tea retailers and buyers',
    ],
    route: '/products/assam-tea/',
  },
  {
    slug: 'agricultural-products',
    name: 'Fresh Agricultural Products',
    shortName: 'Agricultural Products',
    eyebrow: 'Category 05 · Culinary Essentials',
    description:
      'Everyday fresh Indian kitchen staples — onions, garlic, and ginger — supplied to regional markets and wholesale trade buyers.',
    originNote: 'Fresh regional agricultural sourcing',
    heroImage: '/images/prod-ginger.webp',
    heroAlt: 'Fresh raw ginger roots sliced on dark charred wood with golden lighting',
    highlights: [
      'Essential fresh produce for kitchens and trade',
      'Carefully selected for market readiness',
      'Wholesale supply across regional destinations',
    ],
    route: '/products/agricultural-products/',
  },
  {
    slug: 'seasonal-fruits',
    name: 'Seasonal Fruits',
    shortName: 'Seasonal Fruits',
    eyebrow: 'Category 06 · Harvest Offerings',
    description:
      'Seasonal Indian mangoes and pomegranates selected for natural sweetness, vibrant presentation, and trade distribution.',
    originNote: 'Seasonal Indian fruit harvests',
    heroImage: '/images/prod-mangoes.webp',
    heroAlt: 'Ripe golden-saffron Indian mangoes arranged on a dark matte slate platter',
    highlights: [
      'Harvested in season for authentic flavour',
      'Selected for natural appearance and appeal',
      'Enquire for seasonal wholesale availability',
    ],
    route: '/products/seasonal-fruits/',
  },
  {
    slug: 'nuts',
    name: 'Nuts',
    shortName: 'Nuts',
    eyebrow: 'Category 07 · Selected Dry Fruit',
    description:
      'Creamy, whole Indian cashew nuts suited for culinary kitchens, confectionery, retail shelves, and wholesale buyers.',
    originNote: 'Selected Indian cashew supply',
    heroImage: '/images/prod-cashews.webp',
    heroAlt: 'Plump creamy-ivory Indian cashew nuts in a hammered antique brass bowl',
    highlights: [
      'Rich, naturally creamy texture',
      'Ideal for retail, hospitality, and gifting trade',
      'Available for wholesale trade enquiries',
    ],
    route: '/products/nuts/',
  },
];

export const PRODUCTS: ProductItem[] = [
  // Whole Spices
  {
    id: 'cardamom',
    name: 'Cardamom',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Fragrant green cardamom pods prized for their sweet, floral aroma and versatile place in Indian cuisine and spiced teas.',
    originTag: 'Northeast India & Nizambad',
    image: '/images/prod-cardamom.webp',
    alt: 'Plump green cardamom pods spilling from a dark wooden scoop onto dark slate',
    featured: true,
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Aromatic rolled cinnamon bark offering warm, woody sweetness ideal for curries, rice dishes, and artisanal infusions.',
    originTag: 'Northeast India & Nizambad',
    image: '/images/prod-cinnamon.webp',
    alt: 'Tightly rolled cinnamon bark sticks tied with natural twine on dark charred wood',
    featured: true,
  },
  {
    id: 'cloves',
    name: 'Cloves',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Whole dark-mahogany clove buds rich in deep, warming pungency for biryanis, gravies, and traditional spice blends.',
    originTag: 'Northeast India & Nizambad',
    image: '/images/prod-cloves.webp',
    alt: 'Whole dried clove buds heaped in a hammered antique brass bowl on espresso stone',
    featured: false,
  },
  {
    id: 'mace',
    name: 'Mace',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Delicate crimson-amber lacy mace blades (javitri) prized for subtle nutmeg warmth and refined aromatic elegance.',
    originTag: 'Northeast India & Nizambad',
    image: '/images/prod-mace.webp',
    alt: 'Dried lacy crimson-amber mace blades beside a dark walnut dish on slate',
    featured: false,
  },
  {
    id: 'whole-black-pepper',
    name: 'Whole Black Pepper',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Bold, deeply aromatic whole black peppercorns delivering sharp, lingering heat rooted in classic South Indian harvests.',
    originTag: 'Northeast India & Nizambad',
    image: '/images/prod-black-pepper.webp',
    alt: 'Whole black peppercorns inside a matte black ceramic bowl on dark stone',
    featured: true,
  },
  {
    id: 'stone-flower',
    name: 'Stone Flower',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Distinctive dried black stone flower (dagad phool) treasured for its smoky, earthy depth in regional masala blends.',
    originTag: 'India',
    image: '/images/prod-stone-flower.webp',
    alt: 'Dried black stone flower aromatic lichen arranged in a small brass saucer',
    featured: false,
  },
  {
    id: 'whole-kashmiri-chilli',
    name: 'Whole Kashmiri Chilli',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Glossy crimson whole Kashmiri chillies cherished for vibrant ruby colour and mellow, fruity warmth without artificial dyes.',
    originTag: 'India',
    image: '/images/prod-kashmiri-chilli.webp',
    alt: 'Deep crimson wrinkled whole dried Kashmiri chillies on dark matte slate',
    featured: false,
  },
  {
    id: 'whole-guntur-chilli',
    name: 'Whole Guntur Chilli',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Slender scarlet whole Guntur chillies known for assertive heat and classic South Indian depth in tempering and spice mixes.',
    originTag: 'India',
    image: '/images/prod-guntur-chilli.webp',
    alt: 'Fiery scarlet slender whole dried Guntur chillies in a dark charred wooden bowl',
    featured: false,
  },
  {
    id: 'raw-turmeric-fingers',
    name: 'Raw / Dried Turmeric Fingers',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Earthy whole raw and dried turmeric fingers displaying a luminous golden-orange interior and warm, grounding aroma — sourced from Erode, Salem, Lakadong, Rajapuri, and Nizamabad.',
    originTag: 'Northeast India & Nizambad',
    image: '/images/prod-turmeric-fingers.webp',
    alt: 'Whole raw dried turmeric fingers with one snapped open showing bright golden interior',
    featured: true,
  },

  // Ground Spices
  {
    id: 'kashmiri-chilli-powder',
    name: 'Kashmiri Chilli Powder',
    category: 'ground-spices',
    categoryLabel: 'Ground Spices',
    shortDescription:
      'Velvety deep-red Kashmiri chilli powder bringing rich natural hue and gentle warmth with no artificial colours or preservatives.',
    originTag: 'Naturally Sourced',
    image: '/images/prod-kashmiri-powder.webp',
    alt: 'Deep red Kashmiri chilli powder in an antique brass bowl with wooden spoon',
    featured: true,
  },
  {
    id: 'guntur-chilli-powder',
    name: 'Guntur Chilli Powder',
    category: 'ground-spices',
    categoryLabel: 'Ground Spices',
    shortDescription:
      'Vibrant scarlet Guntur chilli powder crafted for bold spice notes, authentic flavour, and clean, natural character.',
    originTag: 'Naturally Sourced',
    image: '/images/prod-guntur-powder.webp',
    alt: 'Vibrant scarlet Guntur chilli powder sculpted smoothly in a dark ceramic dish',
    featured: false,
  },
  {
    id: 'turmeric-powder',
    name: 'Turmeric Powder',
    category: 'ground-spices',
    categoryLabel: 'Ground Spices',
    shortDescription:
      'Luminous golden-saffron turmeric powder offering warm aroma and authentic Indian depth without artificial additives.',
    originTag: 'Naturally Sourced',
    image: '/images/prod-turmeric-powder.webp',
    alt: 'Luminous golden turmeric powder heaped inside a dark stone mortar bowl',
    featured: true,
  },

  // Premium Flavoured Teas
  {
    id: 'peach-tea',
    name: 'Peach Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A smooth, fragrant Assam-based flavoured tea pairing bright orchard peach notes with a refined amber brew.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-peach-tea.webp',
    alt: 'Golden amber peach tea in a clear glass cup with a ripe peach slice and steam',
    featured: true,
  },
  {
    id: 'refreshing-green-tea',
    name: 'Refreshing Green Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A crisp, delicate infusion crafted from selected leaves for a clean, uplifting cup enjoyed morning or afternoon.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-green-tea.webp',
    alt: 'Luminous pale jade green tea in a handcrafted dark stoneware cup',
    featured: true,
  },
  {
    id: 'masala-blend-tea',
    name: 'Masala Blend Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'An aromatic blend marrying robust Assam tea with comforting warm spice character for classic Indian tea rituals.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-masala-tea.webp',
    alt: 'Warm spiced amber masala tea beside whole cardamom, cinnamon, and cloves',
    featured: true,
  },
  {
    id: 'rose-tea',
    name: 'Rose Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A graceful floral blend uniting loose tea leaves with delicate rose aroma for an aromatic, soothing pour.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-rose-tea.webp',
    alt: 'Amber rose tea in a glass teacup adorned with dried pink rose petals',
    featured: true,
  },
  {
    id: 'additional-flavoured-teas',
    name: 'Additional Flavoured Tea Varieties',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'Part of our full catalogue of 24 premium flavoured tea varieties sourced directly from a tea blender in Guwahati, Assam. Enquire to receive the complete flavour list.',
    originTag: '24 Varieties Available',
    image: '/images/prod-assorted-teas.webp',
    alt: 'Assorted tasting bowls holding distinct loose-leaf flavoured teas on forest-green linen',
    featured: false,
  },

  // Assam Tea Leaves
  {
    id: 'assam-tea-leaves',
    name: 'Assam Tea Leaves (7 Varieties)',
    category: 'assam-tea',
    categoryLabel: 'Assam Tea Leaves',
    shortDescription:
      'Seven varieties of Assam tea leaves sourced directly from Guwahati, Assam. Contact us for wholesale details on our available leaf selections.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-assam-leaves.webp',
    alt: 'Rich dark twisted Assam black tea leaves piled inside an antique brass scoop',
    featured: true,
  },

  // Fresh Agricultural Products
  {
    id: 'onions',
    name: 'Onions',
    category: 'agricultural-products',
    categoryLabel: 'Fresh Agricultural Products',
    shortDescription:
      'Fresh deep purple-red onions forming the savoury foundation of everyday home kitchens and commercial food service.',
    originTag: 'Agricultural Supply',
    image: '/images/prod-onions.webp',
    alt: 'Glossy deep purple-red Indian onions resting in a rustic woven dark tray',
    featured: false,
  },
  {
    id: 'garlic',
    name: 'Garlic',
    category: 'agricultural-products',
    categoryLabel: 'Fresh Agricultural Products',
    shortDescription:
      'Plump whole Indian garlic bulbs with crisp ivory skins and unmistakable savoury depth for retail and bulk supply.',
    originTag: 'Agricultural Supply',
    image: '/images/prod-garlic.webp',
    alt: 'Plump whole ivory garlic bulbs and peeled cloves on dark slate stone',
    featured: false,
  },
  {
    id: 'ginger',
    name: 'Ginger',
    category: 'agricultural-products',
    categoryLabel: 'Fresh Agricultural Products',
    shortDescription:
      'Fresh aromatic ginger roots bringing bright, warming zest to spice pastes, beverages, and wholesale produce orders.',
    originTag: 'Agricultural Supply',
    image: '/images/prod-ginger.webp',
    alt: 'Fresh earthy raw ginger roots sliced to show pale yellow interior on dark wood',
    featured: false,
  },

  // Seasonal Fruits
  {
    id: 'mangoes',
    name: 'Mangoes',
    category: 'seasonal-fruits',
    categoryLabel: 'Seasonal Fruits',
    shortDescription:
      'Golden-saffron seasonal Indian mangoes prized for lush aroma and natural sweetness during peak harvest months.',
    originTag: 'Seasonal Harvest',
    image: '/images/prod-mangoes.webp',
    alt: 'Ripe golden-saffron Indian mangoes with a halved mango on dark matte slate',
    featured: false,
  },
  {
    id: 'pomegranates',
    name: 'Pomegranates',
    category: 'seasonal-fruits',
    categoryLabel: 'Seasonal Fruits',
    shortDescription:
      'Ruby-red pomegranates brimming with jewel-like crimson arils, selected carefully for seasonal retail and wholesale buyers.',
    originTag: 'Seasonal Harvest',
    image: '/images/prod-pomegranates.webp',
    alt: 'Whole ruby-red pomegranates with one split open revealing glistening crimson arils',
    featured: false,
  },

  // Nuts
  {
    id: 'cashew-nuts',
    name: 'Cashew Nuts',
    category: 'nuts',
    categoryLabel: 'Nuts',
    shortDescription:
      'Plump creamy-ivory whole Indian cashew nuts ideal for retail shelves, hospitality kitchens, sweets, and trade supply.',
    originTag: 'Selected Dry Fruit',
    image: '/images/prod-cashews.webp',
    alt: 'Creamy-ivory whole Indian cashew nuts heaped in a hammered antique brass bowl',
    featured: true,
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): ProductItem[] {
  return PRODUCTS.filter((product) => product.category === slug);
}
