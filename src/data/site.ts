export const SITE_CONFIG = {
  name: 'JESH INTERNATIONAL',
  proprietor: 'Mrs. Sheela Jeremiah',
  proprietorRole: 'Proprietor, JESH INTERNATIONAL',
  primaryTagline: 'FROM FARM TO FAMILY',
  secondaryTagline: 'Spice Things Up, Naturally!',
  experienceYears: 3,
  siteUrl: 'https://jeshinternational.com', // Update upon production domain assignment
  address: {
    line1: 'No. 75-1B, Opposite Anganvadi Centre,',
    line2: 'Dodda Yelkur, ID Halli Hobli,',
    line3: 'Madhugiri Taluk, Doddayalkur,',
    cityStatePin: 'Tumkur, Karnataka – 572124, India.',
    full: 'No. 75-1B, Opposite Anganvadi Centre, Dodda Yelkur, ID Halli Hobli, Madhugiri Taluk, Doddayalkur, Tumkur, Karnataka – 572124, India.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Dodda+Yelkur+ID+Halli+Hobli+Madhugiri+Taluk+Tumkur+Karnataka+572124+India',
  },
  // Populate these once official contact channels are provided.
  // Empty strings keep floating WhatsApp button and unconfirmed links cleanly hidden.
  contact: {
    whatsappNumber: '' as string, // Format: international digits only, e.g. '919XXXXXXXXX'
    phoneDisplay: '' as string,
    email: '' as string,
    businessHours: '' as string,
  },
  social: {
    instagram: '' as string,
    facebook: '' as string,
    linkedin: '' as string,
  },
  domesticMarkets: [
    {
      name: 'Karnataka',
      role: 'Home Base & Active Market',
      coordinates: [76.64, 14.05] as [number, number],
      description: 'Headquartered in Tumkur with active wholesale and retail supply across the state.',
    },
    {
      name: 'Andhra Pradesh',
      role: 'Active Domestic Market',
      coordinates: [79.74, 15.91] as [number, number],
      description: 'Supplying authentic spices, teas, and agricultural produce to trade partners.',
    },
    {
      name: 'Rajasthan',
      role: 'Active Domestic Market',
      coordinates: [74.22, 27.02] as [number, number],
      description: 'Serving wholesale buyers and distributors across regional markets.',
    },
  ],
  plannedInternationalMarkets: [
    {
      name: 'UAE – Dubai',
      country: 'United Arab Emirates',
      coordinates: [55.27, 25.2] as [number, number],
      description: 'Planned international expansion hub for spices, premium teas, and produce.',
    },
    {
      name: 'Qatar',
      country: 'Qatar',
      coordinates: [51.53, 25.29] as [number, number],
      description: 'Planned trade destination for wholesale spice and Assam tea distribution.',
    },
    {
      name: 'Kuwait',
      country: 'Kuwait',
      coordinates: [47.98, 29.38] as [number, number],
      description: 'Planned expansion market for authentic Indian culinary ingredients and teas.',
    },
    {
      name: 'Malaysia',
      country: 'Malaysia',
      coordinates: [101.69, 3.14] as [number, number],
      description: 'Planned Southeast Asian market for spices, agricultural goods, and flavoured teas.',
    },
  ],
  originCoordinates: [77.21, 13.65] as [number, number], // Tumkur, Karnataka, India
  copyright: '© 2026 JESH INTERNATIONAL. All Rights Reserved.',
  developerCredit: 'Designed & Developed by Beyond Webco.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Our Products', href: '/products/' },
  { label: 'Premium Teas', href: '/products/premium-teas/' },
  { label: 'Global Trade', href: '/global-trade/' },
  { label: 'Contact Us', href: '/contact/' },
] as const;

export const BUSINESS_HIGHLIGHTS = [
  {
    value: '3',
    suffix: ' Years',
    label: 'Market Experience',
    detail: 'Supplying across Karnataka, Andhra Pradesh, and Rajasthan',
  },
  {
    value: '24',
    suffix: ' Blends',
    label: 'Premium Flavoured Teas',
    detail: 'Sourced directly from a tea blender in Guwahati, Assam',
  },
  {
    value: '7',
    suffix: ' Varieties',
    label: 'Assam Tea Leaves',
    detail: 'Selected whole and loose-leaf Assam teas',
  },
  {
    value: 'B2B',
    suffix: ' Supply',
    label: 'Wholesale & Distribution',
    detail: 'Serving retailers, hospitality, and regional trade partners',
  },
  {
    value: '4',
    suffix: ' Markets',
    label: 'Planned International Reach',
    detail: 'Future expansion targeted toward UAE, Qatar, Kuwait & Malaysia',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'Naturally Sourced Products',
    description:
      'Whole and ground spices gathered from established agricultural regions including Kerala and Northeast India.',
    icon: 'Sprout',
  },
  {
    title: 'Authentic Indian Flavours',
    description:
      'Distinct aroma, natural depth, and culinary character rooted in India’s regional spice and tea heritage.',
    icon: 'Sparkles',
  },
  {
    title: 'No Artificial Flavours',
    description:
      'Our spices are kept true to their natural essence, without synthetic flavouring agents.',
    icon: 'Leaf',
  },
  {
    title: 'No Artificial Colours or Preservatives',
    description:
      'Rich crimson chillies and luminous golden turmeric presented in their honest, natural state.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Wholesale Supply & Distribution',
    description:
      'Structured trade support tailored for retailers, wholesalers, distributors, supermarkets, and hospitality.',
    icon: 'Package',
  },
  {
    title: 'Commitment to Quality',
    description:
      'Careful product selection and quality-focused handling from sourcing regions to every buyer we serve.',
    icon: 'Award',
  },
] as const;

export const SOURCING_JOURNEY = [
  {
    step: '01',
    title: 'Natural Sourcing',
    subtitle: 'Kerala, Northeast India & Assam',
    description:
      'Spices are sourced from renowned Indian growing regions, while our teas originate directly from a tea blender in Guwahati, Assam.',
    image: '/images/farm-kerala.webp',
    alt: 'Misty spice plantation hills in Kerala, India at sunrise',
  },
  {
    step: '02',
    title: 'Product Selection',
    subtitle: 'Curated For Aroma & Character',
    description:
      'Whole spices, ground powders, loose Assam tea leaves, fresh produce, fruits, and cashews are selected with attention to freshness and visual appeal.',
    image: '/images/farm-harvest.webp',
    alt: 'Freshly harvested red Kashmiri chillies and raw turmeric fingers in woven baskets',
  },
  {
    step: '03',
    title: 'Quality-Focused Handling',
    subtitle: 'Preserving Natural Goodness',
    description:
      'Each category is handled with care to safeguard natural colour, essential aroma, and authentic culinary character without artificial additives.',
    image: '/images/farm-assam.webp',
    alt: 'Lush emerald-green tea gardens of Assam under gentle morning mist',
  },
  {
    step: '04',
    title: 'Wholesale Distribution',
    subtitle: 'Reliable Regional Supply',
    description:
      'Supplying retailers, distributors, supermarkets, hotels, restaurants, and tea specialists across Karnataka, Andhra Pradesh, and Rajasthan.',
    image: '/images/farm-wholesale.webp',
    alt: 'Natural jute burlap sacks and dark teak display trays of whole spices in a trading warehouse',
  },
  {
    step: '05',
    title: 'From Farm to Family',
    subtitle: 'Bringing Tradition To Every Table',
    description:
      'Every spice pod and tea leaf carries our founding promise — Spice Things Up, Naturally! — with plans to grow beyond India’s borders.',
    image: '/images/about-spices.webp',
    alt: 'Editorial arrangement of whole Indian spices in antique brass bowls on dark espresso slate',
  },
] as const;

export const BUYER_SEGMENTS = [
  'Retailers',
  'Wholesalers',
  'Distributors',
  'Supermarkets',
  'Hotels & Restaurants',
  'Tea Retailers',
  'International Buyers',
] as const;

export function buildWhatsAppEnquiryUrl(message: string): string | null {
  const cleanNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
  if (!cleanNumber) return null;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
