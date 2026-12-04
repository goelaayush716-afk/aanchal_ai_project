export const COLLECTION_PRODUCTS = [
  {
    key: 'handbag',
    cardTitle: 'Designer Handbags',
    cardDesc: 'Premium Italian leather with gold-finished hardware',
    cardImage: '/images/designer-handbag.png',
    fallbackImage: '/images/designer-handbag.png',
    cardAlt: 'Designer Handbag',
    category: 'Designer Collection',
    title: 'Royal Luxe Leather Handbag',
    tagline: 'Timeless sophistication for the modern woman.',
    description:
      'Crafted from premium Italian leather with gold-finished hardware for timeless sophistication. Features a spacious interior with multiple compartments, secure magnetic closure, and scratch-resistant leather that ages beautifully.',
    price: '₹18,999',
    originalPrice: '₹25,000',
    image: '/images/designer-handbag.png',
    features: [
      'Premium Italian leather',
      'Gold-plated hardware',
      'Spacious interior with organizer pockets',
      'Secure magnetic snap closure',
      'Scratch-resistant finish',
      'Detachable shoulder strap',
    ],
  },
  {
    key: 'clutch',
    cardTitle: 'Evening Clutches',
    cardDesc: 'Crystal-embellished elegance for your finest evenings',
    cardImage: '/images/evening-clutch.png',
    fallbackImage: '/images/evening-clutch.png',
    cardAlt: 'Evening Clutch',
    category: 'Evening Collection',
    title: 'Crystal Noir Evening Clutch',
    tagline: 'Elegance in every detail.',
    description:
      'A stunning evening clutch adorned with hand-set crystal embellishments on premium satin. Features a concealed chain strap, plush velvet lining, and enough room for your essentials. The perfect accessory for weddings, galas, and special occasions.',
    price: '₹8,999',
    originalPrice: '₹12,000',
    image: '/images/evening-clutch.png',
    features: [
      'Hand-set crystal embellishments',
      'Premium satin exterior',
      'Velvet-lined interior',
      'Concealed gold chain strap',
      'Secure clasp closure',
      'Compact yet spacious design',
    ],
  },
  {
    key: 'tote',
    cardTitle: 'Luxury Tote Bags',
    cardDesc: 'Spacious sophistication for the modern woman',
    cardImage: '/images/luxury-tote.png',
    fallbackImage: '/images/designer-handbag.png',
    cardAlt: 'Luxury Tote Bag',
    category: 'Tote Collection',
    title: 'Emerald Luxe Leather Tote',
    tagline: 'Spacious sophistication for the modern woman.',
    description:
      'The Emerald Luxe Tote redefines everyday luxury. Crafted from full-grain leather in a rich emerald hue with gold-plated zippers and hardware. The spacious interior accommodates laptops, documents, and daily essentials while maintaining an elegant silhouette.',
    price: '₹14,999',
    originalPrice: '₹19,999',
    image: '/images/luxury-tote.png',
    features: [
      'Full-grain leather construction',
      'Gold-plated zipper & hardware',
      'Padded laptop compartment',
      'Interior organizer pockets',
      'Reinforced handles',
      'Durable metal base studs',
    ],
  },
  {
    key: 'limited',
    cardTitle: 'Limited Edition',
    cardDesc: "Exclusive hand-numbered collector's masterpiece",
    cardImage: '/images/limited-edition-bag.png',
    fallbackImage: '/images/hero-bag.png',
    cardAlt: 'Limited Edition Collection',
    category: 'Limited Edition',
    title: 'Royal Heritage Collection',
    tagline: 'Exclusively crafted. Hand-numbered.',
    description:
      "The Royal Heritage bag is our most exclusive creation. Only 100 pieces will ever exist, each hand-numbered and crafted from rose gold metallic leather with an intricate embossed monogram pattern. Gold chain handles and crystal accents complete this collector's masterpiece.",
    price: '₹45,000',
    originalPrice: '₹55,000',
    image: '/images/limited-edition-bag.png',
    features: [
      'Rose gold metallic leather',
      'Hand-embossed monogram pattern',
      'Gold chain handle with leather grip',
      'Swarovski crystal accents',
      'Hand-numbered certificate',
      "Luxury collector's packaging",
    ],
  },
];

export const FEATURED_PRODUCT = {
  category: 'Designer Collection',
  title: 'Royal Luxe Leather Tote',
  tagline:
    'Crafted from premium Italian leather with gold-finished hardware for timeless sophistication.',
  price: '₹18,999',
  originalPrice: '₹25,000',
  availability: 'In Stock — Ready to Ship',
  description:
    'Each Royal Luxe Tote is a testament to exceptional craftsmanship. Made from premium Italian leather with gold-plated hardware, this bag features a spacious interior with multiple compartments, secure zipper closure, and scratch-resistant leather that ages beautifully. The detachable shoulder strap offers versatile carrying options for the modern woman.',
  features: [
    '100% Genuine Italian Leather',
    'Gold-plated hardware & zipper pulls',
    'Spacious interior with organizer pockets',
    'Secure zipper closure',
    'Scratch-resistant premium finish',
    'Detachable shoulder strap',
    'Durable metal base studs',
    'Premium inner lining',
  ],
  dimensions: [
    'Height: 28 cm',
    'Width: 35 cm',
    'Depth: 14 cm',
    'Handle Drop: 20 cm',
  ],
  gallery: [
    {
      src: '/images/designer-handbag.png',
      fallback: '/images/designer-handbag.png',
      alt: 'Front view',
      mainAlt: 'Royal Luxe Leather Tote - Front View',
    },
    {
      src: '/images/luxury-tote.png',
      fallback: '/images/designer-handbag.png',
      alt: 'Side view',
      mainAlt: 'Royal Luxe Leather Tote - Side View',
    },
    {
      src: '/images/craftsmanship-bag.png',
      fallback: '/images/craftsmanship-bag.png',
      alt: 'Stitching detail',
      mainAlt: 'Royal Luxe Leather Tote - Stitching Detail',
    },
    {
      src: '/images/hero-bag.png',
      fallback: '/images/hero-bag.png',
      alt: 'Model carrying the bag',
      mainAlt: 'Royal Luxe Leather Tote - Lifestyle View',
    },
  ],
  colors: [
    { value: 'burgundy', label: 'Deep Burgundy' },
    { value: 'black', label: 'Matte Black' },
    { value: 'emerald', label: 'Dark Emerald' },
    { value: 'rose', label: 'Rose Gold' },
  ],
};

export const PRICING_TIERS = [
  {
    label: 'Clutches',
    priceRange: '₹5,000 – ₹12,000',
    description:
      'Crystal-embellished evening clutches for galas, weddings, and special occasions.',
    highlighted: false,
  },
  {
    label: 'Designer Handbags',
    priceRange: '₹10,000 – ₹30,000',
    description:
      'Premium Italian leather handbags with gold-plated hardware and timeless design.',
    highlighted: true,
  },
  {
    label: 'Limited Edition',
    priceRange: '₹40,000+',
    description:
      "Hand-numbered collector's bags, exotic leather accents, Swarovski crystals.",
    highlighted: false,
  },
  {
    label: 'Care Kit Add-On',
    priceRange: '₹999',
    description:
      'Leather conditioner, microfiber cloth, care booklet & premium storage bag.',
    highlighted: false,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '"The finishing and elegance are beyond expectations. Every detail speaks of luxury and sophistication."',
    author: 'Priya Sharma',
    title: 'Fashion Influencer, Mumbai',
  },
  {
    quote:
      '"I\'ve carried Gucci and Louis Vuitton, but Luvia offers the same premium feel at a fraction of the price. Absolutely stunning craftsmanship."',
    author: 'Ananya Reddy',
    title: 'Creative Director, Vogue India',
  },
  {
    quote:
      '"From the packaging to the last stitch — every detail speaks volumes. My bridal clutch was the highlight of my trousseau."',
    author: 'Meera Kapoor',
    title: 'Bride & Lifestyle Blogger',
  },
];

export const CRAFT_FEATURES = [
  '100% Genuine Leather',
  'Handcrafted Detailing',
  'Gold-Plated Hardware',
  'Premium Inner Lining',
];

export const PACKAGING_FEATURES = [
  'Magnetic Closure Rigid Box',
  'Gold Embossed Logo',
  'Satin Dust Bag',
  'Personalized Thank You Card',
  'Certificate of Authenticity',
];

export const VIP_PERKS = [
  'Early Access',
  'Exclusive Drops',
  'VIP Events',
  'Member Pricing',
];

export const ABOUT_VALUES = [
  {
    icon: '✦',
    title: 'Craftsmanship',
    description:
      "200+ hand-finished steps in every bag. We believe perfection isn't a destination — it's a discipline.",
  },
  {
    icon: '◆',
    title: 'Elegance',
    description:
      'Only the finest materials. Only the most skilled hands. We design for women who demand sophistication without compromise.',
  },
  {
    icon: '★',
    title: 'Confidence',
    description:
      'Our bags are designed to make you feel something — a quiet, unwavering confidence that defines the iconic woman.',
  },
];
