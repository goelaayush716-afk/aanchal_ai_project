import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

export function mapProductRow(row) {
  return {
    id: row.id,
    key: row.product_key,
    category: row.category,
    cardTitle: row.card_title,
    cardDesc: row.card_desc,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    price: row.price,
    priceInr: row.price_inr,
    originalPrice: row.original_price,
    originalPriceInr: row.original_price_inr,
    image: row.image,
    fallbackImage: row.fallback_image,
    cardAlt: row.card_alt,
    availability: row.availability,
    features: JSON.parse(row.features_json),
    dimensions: JSON.parse(row.dimensions_json),
    colors: JSON.parse(row.colors_json),
    gallery: JSON.parse(row.gallery_json),
    stock: row.stock,
    isFeatured: Boolean(row.is_featured),
    isCollection: Boolean(row.is_collection),
  };
}

router.get('/products', (req, res) => {
  const { collection, featured } = req.query;
  let query = 'SELECT * FROM products';
  const conditions = [];

  if (collection === 'true') {
    conditions.push('is_collection = 1');
  }
  if (featured === 'true') {
    conditions.push('is_featured = 1');
  }

  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  query += ' ORDER BY id ASC';
  const rows = db.prepare(query).all();

  res.json({
    ok: true,
    products: rows.map(mapProductRow),
  });
});

router.get('/products/:key', (req, res) => {
  const row = db
    .prepare('SELECT * FROM products WHERE product_key = ?')
    .get(req.params.key);

  if (!row) {
    return res.status(404).json({
      ok: false,
      error: 'Product not found',
    });
  }

  return res.json({
    ok: true,
    product: mapProductRow(row),
  });
});

router.get('/pricing', (_req, res) => {
  const rows = db
    .prepare('SELECT * FROM pricing_tiers ORDER BY sort_order ASC, id ASC')
    .all();

  res.json({
    ok: true,
    pricingTiers: rows.map((row) => ({
      id: row.id,
      label: row.label,
      priceRange: row.price_range,
      description: row.description,
      highlighted: Boolean(row.highlighted),
    })),
  });
});

export default router;
