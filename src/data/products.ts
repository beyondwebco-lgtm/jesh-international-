export type CategorySlug =
  | 'whole-spices'
  | 'ground-spices'
  | 'premium-teas'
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
    originNote: 'Sourced from Northeast India & Nizamabad',
    heroImage: '/images/prod-cardamom.webp',
    heroAlt: 'Whole green cardamom pods in a dark wooden scoop on espresso slate',
    highlights: [
      'Sourced from Northeast India & Nizamabad',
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
    heroImage: '/images/prod-kashmiri-powder.jpg',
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
    eyebrow: 'Category 03 · 9 Flavoured & Assam Varieties',
    description:
      'A curated collection of 9 premium flavoured teas, green teas, and classic Assam CTC & masala blends sourced directly from a dedicated tea blender in Guwahati, Assam.',
    originNote: 'Direct sourcing from Guwahati, Assam',
    heroImage: '/images/tea-experience.webp',
    heroAlt: 'Steaming glass teapot with loose Assam tea leaves, dried rose petals, and peach slices',
    highlights: [
      '9 curated flavoured, green, and Assam CTC teas',
      'Direct sourcing from a tea blender in Guwahati, Assam',
      'Hot, iced, and wholesale supply options available',
    ],
    route: '/products/premium-teas/',
  },
  {
    slug: 'agricultural-products',
    name: 'Fresh Agricultural Products',
    shortName: 'Agricultural Products',
    eyebrow: 'Category 04 · Culinary Essentials',
    description:
      'Everyday Indian kitchen staples — onions, garlic, ginger, Basmati rice, and Sona Masoori rice (long) — supplied to regional markets and wholesale trade buyers.',
    originNote: 'Fresh regional agricultural sourcing',
    heroImage: '/images/prod-ginger.jpg',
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
    eyebrow: 'Category 05 · Harvest Offerings',
    description:
      'Seasonal Indian mangoes and pomegranates selected for natural sweetness, vibrant presentation, and trade distribution.',
    originNote: 'Seasonal Indian fruit harvests',
    heroImage: '/images/prod-mangoes-hero.jpg',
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
    eyebrow: 'Category 06 · Selected Dry Fruit',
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
    name: 'Cardamom - Normal/Fruit',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Fragrant green cardamom pods prized for their sweet, floral aroma and versatile place in Indian cuisine and spiced teas.',
    originTag: 'Northeast India & Nizamabad',
    image: '/images/prod-cardamom.webp',
    alt: 'Plump green cardamom pods spilling from a dark wooden scoop onto dark slate',
    featured: true,
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon - Broken/Roll',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Aromatic rolled cinnamon bark offering warm, woody sweetness ideal for curries, rice dishes, and artisanal infusions.',
    originTag: 'Northeast India & Nizamabad',
    image: '/images/prod-cinnamon.jpg',
    alt: 'Tightly rolled aromatic cinnamon bark sticks',
    featured: true,
  },
  {
    id: 'cloves',
    name: 'Cloves',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Whole dark-mahogany clove buds rich in deep, warming pungency for biryanis, gravies, and traditional spice blends.',
    originTag: 'Northeast India & Nizamabad',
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
    originTag: 'Northeast India & Nizamabad',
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
    originTag: 'Northeast India & Nizamabad',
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
    id: 'star-anise',
    name: 'Star Anise',
    category: 'whole-spices',
    categoryLabel: 'Whole Spices',
    shortDescription:
      'Whole eight-pointed aromatic star anise pods imparting sweet liquorice warmth to biryanis, gravies, masala chai, and spice blends.',
    originTag: 'Northeast India & Nizamabad',
    image: '/images/prod-star-anise.jpg',
    alt: 'Whole dried star anise pods resting on a carved wooden spoon',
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
    image: '/images/prod-kashmiri-chilli.jpg',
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
    originTag: 'Northeast India & Nizamabad',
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
    image: '/images/prod-kashmiri-powder.jpg',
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

  // Premium Flavoured Teas (9 varieties)
  {
    id: 'premium-ctc-milk-black-tea',
    name: 'Premium CTC Milk & Black Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'Rich, full-bodied Assam CTC tea leaves crafted for both robust milk tea and brisk, aromatic black tea — sourced directly from Guwahati, Assam.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-assam-leaves.webp',
    alt: 'Rich dark twisted Assam CTC black tea leaves piled inside an antique brass scoop',
    featured: true,
  },
  {
    id: 'masala-blend-milk-black-tea',
    name: 'Masala Blend Milk & Black Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'An aromatic blend marrying robust Assam tea with comforting warm Indian spices, ideal for both milk tea and black tea.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-masala-tea.webp',
    alt: 'Warm spiced amber masala tea beside whole cardamom, cinnamon, and cloves',
    featured: true,
  },
  {
    id: 'slim-tox-relax-green-tea',
    name: 'Slim Tox Relax Green Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A calming blend of green tea, hibiscus, and garcinia cambogia with soothing tulsi and valerian root, infused with nettle, anise seed, ginger, turmeric, senna leaves, and arjun bark. Promotes relaxation and detoxification.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-slimtox-tea.jpg',
    alt: 'Loose-leaf Slim Tox Relax Green Tea blend with hibiscus petals, herbs, and spices',
    featured: true,
  },
  {
    id: 'peach-tea',
    name: 'Peach Iced Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A delightful blend of premium Darjeeling black tea, succulent peach fruit bits, and natural peach flavour. Light, fruity, and invigorating, offering a balance of sweetness and freshness with the enriching benefits of black tea.',
    originTag: 'Iced Tea · Guwahati, Assam',
    image: '/images/prod-peach-tea.webp',
    alt: 'Golden amber peach tea in a clear glass cup with a ripe peach slice and steam',
    featured: true,
  },
  {
    id: 'rose-tea',
    name: 'Rose Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A delicate and aromatic blend of premium tea leaves infused with the fragrant essence of rose flavour and real rose petals. Best enjoyed iced, this soothing floral tea is perfect for relaxation and unwinding.',
    originTag: 'Iced Tea · Guwahati, Assam',
    image: '/images/prod-rose-tea.webp',
    alt: 'Amber rose tea in a glass teacup adorned with dried pink rose petals',
    featured: true,
  },
  {
    id: 'berries-jungle-green-tea',
    name: 'Berries Jungle Green Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'Prepared hot or as iced tea — a luscious medley of premium tea blended with blueberries, cranberries, strawberries, and a hint of strawberry flavour. Bursting with fruity richness and antioxidants for a refreshing, vibrant taste.',
    originTag: 'Hot / Cold · Guwahati, Assam',
    image: '/images/prod-berries-jungle-tea.jpg',
    alt: 'Loose-leaf Berries Jungle Green Tea with dried blueberries, cranberries, and strawberries',
    featured: true,
  },
  {
    id: 'honey-ginger-green-tea',
    name: 'Honey Ginger Green Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'Combines the soothing essence of premium green tea with the natural sweetness of honey and the warming kick of ginger flakes. An invigorating balance of sweet and spicy flavours with the natural benefits of honey and ginger.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-assorted-teas.webp',
    alt: 'Warm loose-leaf Honey Ginger Green Tea poured beside botanical infusions',
    featured: false,
  },
  {
    id: 'ten-herbs-green-tea',
    name: 'Ten Herbs Green Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A robust blend of green tea with amla, tulsi, and giloy, complemented by warming cinnamon, ginger, turmeric, mint, fennel, black pepper, and ashwagandha to support immunity through a refreshing, revitalizing herbal infusion.',
    originTag: 'Hot · Guwahati, Assam',
    image: '/images/prod-ten-herbs-tea.jpg',
    alt: 'Loose-leaf Ten Herbs Green Tea blend with turmeric pieces, fennel, and botanicals',
    featured: false,
  },
  {
    id: 'refreshing-green-tea',
    name: 'Refreshing Green Tea',
    category: 'premium-teas',
    categoryLabel: 'Premium Flavoured Teas',
    shortDescription:
      'A revitalizing blend of green tea with refreshing lemongrass and cooling mint. This invigorating infusion delivers a crisp, aromatic flavour, perfect for a quick energy boost and a soothing experience any time of day.',
    originTag: 'Guwahati, Assam',
    image: '/images/prod-green-tea.webp',
    alt: 'Luminous pale jade green tea in a handcrafted dark stoneware cup',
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
    image: '/images/prod-onions.jpg',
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
    image: '/images/prod-garlic.jpg',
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
    image: '/images/prod-ginger.jpg',
    alt: 'Fresh earthy raw ginger roots sliced to show pale yellow interior on dark wood',
    featured: false,
  },
  {
    id: 'basmati-rice',
    name: 'Basmati Rice',
    category: 'agricultural-products',
    categoryLabel: 'Fresh Agricultural Products',
    shortDescription:
      'Extra-long, slender aromatic Indian Basmati rice prized for its delicate fragrance, fluffy separate grains, and classic place in biryanis and festive dishes.',
    originTag: 'Agricultural Supply',
    image: '/images/prod-basmati-rice.jpg',
    alt: 'Long-grain aromatic white Indian Basmati rice in a handcrafted wooden bowl',
    featured: false,
  },
  {
    id: 'sona-masoori-rice-long',
    name: 'Sona Masoori Rice (Long)',
    category: 'agricultural-products',
    categoryLabel: 'Fresh Agricultural Products',
    shortDescription:
      'Lightweight, aromatic long-grain Sona Masoori rice known for soft, fluffy texture and everyday versatility across South Indian homes, hospitality, and wholesale supply.',
    originTag: 'Agricultural Supply',
    image: '/images/prod-sona-masoori-rice.jpg',
    alt: 'Clean ivory long-grain Sona Masoori rice heaped in a rustic bowl',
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
    image: '/images/prod-mangoes.jpg',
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
    image: '/images/prod-pomegranates.jpg',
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
