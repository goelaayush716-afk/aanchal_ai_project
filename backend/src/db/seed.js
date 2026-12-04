import { fileURLToPath } from 'node:url';
import db, { initSchema } from './database.js';

const DEFAULT_DIMENSIONS = [
  'Height: 28 cm',
  'Width: 35 cm',
  'Depth: 14 cm',
  'Handle Drop: 20 cm',
];

const DEFAULT_COLORS = [
  { value: 'burgundy', label: 'Deep Burgundy' },
  { value: 'black', label: 'Matte Black' },
  { value: 'emerald', label: 'Dark Emerald' },
  { value: 'rose', label: 'Rose Gold' },
];

const DEFAULT_GALLERY = [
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
];

const SEED_PRODUCTS = [
  {
    product_key: 'featured-tote',
    category: 'Designer Collection',
    card_title: 'Royal Luxe Leather Tote',
    card_desc: 'Premium Italian leather with gold-finished hardware',
    title: 'Royal Luxe Leather Tote',
    tagline:
      'Crafted from premium Italian leather with gold-finished hardware for timeless sophistication.',
    description:
      'Each Royal Luxe Tote is a testament to exceptional craftsmanship. Made from premium Italian leather with gold-plated hardware, this bag features a spacious interior with multiple compartments, secure zipper closure, and scratch-resistant leather that ages beautifully. The detachable shoulder strap offers versatile carrying options for the modern woman.',
    price: '₹18,999',
    price_inr: 18999,
    original_price: '₹25,000',
    original_price_inr: 25000,
    image: '/images/designer-handbag.png',
    fallback_image: '/images/designer-handbag.png',
    card_alt: 'Royal Luxe Leather Tote',
    availability: 'In Stock — Ready to Ship',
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
    dimensions: DEFAULT_DIMENSIONS,
    colors: DEFAULT_COLORS,
    gallery: DEFAULT_GALLERY,
    stock: 25,
    is_featured: 1,
    is_collection: 0,
  },
  {
    product_key: 'handbag',
    category: 'Designer Collection',
    card_title: 'Designer Handbags',
    card_desc: 'Premium Italian leather with gold-finished hardware',
    title: 'Royal Luxe Leather Handbag',
    tagline: 'Timeless sophistication for the modern woman.',
    description:
      'Crafted from premium Italian leather with gold-finished hardware for timeless sophistication. Features a spacious interior with multiple compartments, secure magnetic closure, and scratch-resistant leather that ages beautifully.',
    price: '₹18,999',
    price_inr: 18999,
    original_price: '₹25,000',
    original_price_inr: 25000,
    image: '/images/designer-handbag.png',
    fallback_image: '/images/designer-handbag.png',
    card_alt: 'Designer Handbag',
    availability: 'In Stock — Ready to Ship',
    features: [
      'Premium Italian leather',
      'Gold-plated hardware',
      'Spacious interior with organizer pockets',
      'Secure magnetic snap closure',
      'Scratch-resistant finish',
      'Detachable shoulder strap',
    ],
    dimensions: DEFAULT_DIMENSIONS,
    colors: DEFAULT_COLORS,
    gallery: DEFAULT_GALLERY,
    stock: 20,
    is_featured: 0,
    is_collection: 1,
  },
  {
    product_key: 'clutch',
    category: 'Evening Collection',
    card_title: 'Evening Clutches',
    card_desc: 'Crystal-embellished elegance for your finest evenings',
    title: 'Crystal Noir Evening Clutch',
    tagline: 'Elegance in every detail.',
    description:
      'A stunning evening clutch adorned with hand-set crystal embellishments on premium satin. Features a concealed chain strap, plush velvet lining, and enough room for your essentials. The perfect accessory for weddings, galas, and special occasions.',
    price: '₹8,999',
    price_inr: 8999,
    original_price: '₹12,000',
    original_price_inr: 12000,
    image: '/images/evening-clutch.png',
    fallback_image: '/images/evening-clutch.png',
    card_alt: 'Evening Clutch',
    availability: 'In Stock — Ready to Ship',
    features: [
      'Hand-set crystal embellishments',
      'Premium satin exterior',
      'Velvet-lined interior',
      'Concealed gold chain strap',
      'Secure clasp closure',
      'Compact yet spacious design',
    ],
    dimensions: ['Height: 13 cm', 'Width: 22 cm', 'Depth: 6 cm', 'Chain Drop: 55 cm'],
    colors: DEFAULT_COLORS,
    gallery: [
      {
        src: '/images/evening-clutch.png',
        fallback: '/images/evening-clutch.png',
        alt: 'Front view',
        mainAlt: 'Crystal Noir Evening Clutch - Front View',
      },
      ...DEFAULT_GALLERY.filter((g) => g.src !== '/images/evening-clutch.png').slice(0, 3),
    ],
    stock: 18,
    is_featured: 0,
    is_collection: 1,
  },
  {
    product_key: 'tote',
    category: 'Tote Collection',
    card_title: 'Luxury Tote Bags',
    card_desc: 'Spacious sophistication for the modern woman',
    title: 'Emerald Luxe Leather Tote',
    tagline: 'Spacious sophistication for the modern woman.',
    description:
      'The Emerald Luxe Tote redefines everyday luxury. Crafted from full-grain leather in a rich emerald hue with gold-plated zippers and hardware. The spacious interior accommodates laptops, documents, and daily essentials while maintaining an elegant silhouette.',
    price: '₹14,999',
    price_inr: 14999,
    original_price: '₹19,999',
    original_price_inr: 19999,
    image: '/images/luxury-tote.png',
    fallback_image: '/images/designer-handbag.png',
    card_alt: 'Luxury Tote Bag',
    availability: 'In Stock — Ready to Ship',
    features: [
      'Full-grain leather construction',
      'Gold-plated zipper & hardware',
      'Padded laptop compartment',
      'Interior organizer pockets',
      'Reinforced handles',
      'Durable metal base studs',
    ],
    dimensions: DEFAULT_DIMENSIONS,
    colors: DEFAULT_COLORS,
    gallery: [
      {
        src: '/images/luxury-tote.png',
        fallback: '/images/designer-handbag.png',
        alt: 'Front view',
        mainAlt: 'Emerald Luxe Leather Tote - Front View',
      },
      ...DEFAULT_GALLERY.filter((g) => g.src !== '/images/luxury-tote.png').slice(0, 3),
    ],
    stock: 15,
    is_featured: 0,
    is_collection: 1,
  },
  {
    product_key: 'limited',
    category: 'Limited Edition',
    card_title: 'Limited Edition',
    card_desc: "Exclusive hand-numbered collector's masterpiece",
    title: 'Royal Heritage Collection',
    tagline: 'Exclusively crafted. Hand-numbered.',
    description:
      "The Royal Heritage bag is our most exclusive creation. Only 100 pieces will ever exist, each hand-numbered and crafted from rose gold metallic leather with an intricate embossed monogram pattern. Gold chain handles and crystal accents complete this collector's masterpiece.",
    price: '₹45,000',
    price_inr: 45000,
    original_price: '₹55,000',
    original_price_inr: 55000,
    image: '/images/limited-edition-bag.png',
    fallback_image: '/images/hero-bag.png',
    card_alt: 'Limited Edition Collection',
    availability: 'Limited Release — 100 Numbered Pieces',
    features: [
      'Rose gold metallic leather',
      'Hand-embossed monogram pattern',
      'Gold chain handle with leather grip',
      'Swarovski crystal accents',
      'Hand-numbered certificate',
      "Luxury collector's packaging",
    ],
    dimensions: ['Height: 24 cm', 'Width: 30 cm', 'Depth: 12 cm', 'Handle Drop: 18 cm'],
    colors: DEFAULT_COLORS,
    gallery: [
      {
        src: '/images/limited-edition-bag.png',
        fallback: '/images/hero-bag.png',
        alt: 'Front view',
        mainAlt: 'Royal Heritage Collection - Front View',
      },
      ...DEFAULT_GALLERY.filter((g) => g.src !== '/images/limited-edition-bag.png').slice(0, 3),
    ],
    stock: 12,
    is_featured: 0,
    is_collection: 1,
  },
];

const SEED_PRICING = [
  {
    label: 'Clutches',
    price_range: '₹5,000 – ₹12,000',
    description:
      'Crystal-embellished evening clutches for galas, weddings, and special occasions.',
    highlighted: 0,
    sort_order: 1,
  },
  {
    label: 'Designer Handbags',
    price_range: '₹10,000 – ₹30,000',
    description:
      'Premium Italian leather handbags with gold-plated hardware and timeless design.',
    highlighted: 1,
    sort_order: 2,
  },
  {
    label: 'Limited Edition',
    price_range: '₹40,000+',
    description:
      "Hand-numbered collector's bags, exotic leather accents, Swarovski crystals.",
    highlighted: 0,
    sort_order: 3,
  },
  {
    label: 'Care Kit Add-On',
    price_range: '₹999',
    description:
      'Leather conditioner, microfiber cloth, care booklet & premium storage bag.',
    highlighted: 0,
    sort_order: 4,
  },
];

const SEED_TESTIMONIALS = [
  {
    quote:
      '"The finishing and elegance are beyond expectations. Every detail speaks of luxury and sophistication."',
    author: 'Priya Sharma',
    title: 'Fashion Influencer, Mumbai',
    rating: 5,
    sort_order: 1,
  },
  {
    quote:
      '"I\'ve carried Gucci and Louis Vuitton, but Luvia offers the same premium feel at a fraction of the price. Absolutely stunning craftsmanship."',
    author: 'Ananya Reddy',
    title: 'Creative Director, Vogue India',
    rating: 5,
    sort_order: 2,
  },
  {
    quote:
      '"From the packaging to the last stitch — every detail speaks volumes. My bridal clutch was the highlight of my trousseau."',
    author: 'Meera Kapoor',
    title: 'Bride & Lifestyle Blogger',
    rating: 5,
    sort_order: 3,
  },
];

export function seedDatabase() {
  initSchema();

  const productCount = db.prepare('SELECT COUNT(*) AS count FROM products').get().count;
  if (productCount === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (
        product_key, category, card_title, card_desc, title, tagline, description,
        price, price_inr, original_price, original_price_inr, image, fallback_image,
        card_alt, availability, features_json, dimensions_json, colors_json, gallery_json,
        stock, is_featured, is_collection
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of SEED_PRODUCTS) {
      insertProduct.run(
        p.product_key,
        p.category,
        p.card_title,
        p.card_desc,
        p.title,
        p.tagline,
        p.description,
        p.price,
        p.price_inr,
        p.original_price,
        p.original_price_inr,
        p.image,
        p.fallback_image,
        p.card_alt,
        p.availability,
        JSON.stringify(p.features),
        JSON.stringify(p.dimensions),
        JSON.stringify(p.colors),
        JSON.stringify(p.gallery),
        p.stock,
        p.is_featured,
        p.is_collection
      );
    }
  }

  const pricingCount = db.prepare('SELECT COUNT(*) AS count FROM pricing_tiers').get().count;
  if (pricingCount === 0) {
    const insertPricing = db.prepare(`
      INSERT INTO pricing_tiers (label, price_range, description, highlighted, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `);
    for (const tier of SEED_PRICING) {
      insertPricing.run(
        tier.label,
        tier.price_range,
        tier.description,
        tier.highlighted,
        tier.sort_order
      );
    }
  }

  const testimonialCount = db.prepare('SELECT COUNT(*) AS count FROM testimonials').get().count;
  if (testimonialCount === 0) {
    const insertTestimonial = db.prepare(`
      INSERT INTO testimonials (quote, author, title, rating, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `);
    for (const item of SEED_TESTIMONIALS) {
      insertTestimonial.run(
        item.quote,
        item.author,
        item.title,
        item.rating,
        item.sort_order
      );
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedDatabase();
  console.log('Luvia database initialized and seeded.');
}
