import { Router } from 'express';
import db from '../db/database.js';

const router = Router();
export const CARE_KIT_PRICE_INR = 999;

export function formatInr(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function buildCartPayload(sessionId) {
  const rows = db
    .prepare(
      `
      SELECT
        c.id,
        c.product_key,
        c.color,
        c.quantity,
        c.include_care_kit,
        p.title,
        p.category,
        p.price,
        p.price_inr,
        p.image,
        p.fallback_image,
        p.stock
      FROM cart_items c
      JOIN products p ON p.product_key = c.product_key
      WHERE c.session_id = ?
      ORDER BY c.created_at ASC, c.id ASC
      `
    )
    .all(sessionId);

  let subtotalInr = 0;
  let careKitInr = 0;
  let totalCount = 0;

  const items = rows.map((row) => {
    const itemSubtotal = row.price_inr * row.quantity;
    const itemCareKit = row.include_care_kit ? CARE_KIT_PRICE_INR * row.quantity : 0;
    subtotalInr += itemSubtotal;
    careKitInr += itemCareKit;
    totalCount += row.quantity;

    return {
      id: row.id,
      productKey: row.product_key,
      title: row.title,
      category: row.category,
      color: row.color,
      quantity: row.quantity,
      includeCareKit: Boolean(row.include_care_kit),
      unitPrice: row.price,
      unitPriceInr: row.price_inr,
      lineTotalInr: itemSubtotal + itemCareKit,
      lineTotal: formatInr(itemSubtotal + itemCareKit),
      image: row.image,
      fallbackImage: row.fallback_image,
      stock: row.stock,
    };
  });

  const totalInr = subtotalInr + careKitInr;

  return {
    items,
    totalCount,
    subtotalInr,
    subtotal: formatInr(subtotalInr),
    careKitInr,
    careKitTotal: formatInr(careKitInr),
    totalInr,
    total: formatInr(totalInr),
  };
}

router.get('/', (req, res) => {
  res.json({
    ok: true,
    cart: buildCartPayload(req.sessionId),
  });
});

router.post('/', (req, res) => {
  const {
    productKey = 'featured-tote',
    color = '',
    quantity = 1,
    includeCareKit = false,
  } = req.body || {};

  const parsedQty = Number.parseInt(quantity, 10);
  if (!Number.isInteger(parsedQty) || parsedQty < 1 || parsedQty > 20) {
    return res.status(400).json({
      ok: false,
      error: 'Quantity must be between 1 and 20.',
    });
  }

  const product = db
    .prepare('SELECT product_key, stock FROM products WHERE product_key = ?')
    .get(productKey);

  if (!product) {
    return res.status(404).json({
      ok: false,
      error: 'Product not found.',
    });
  }

  if (product.stock < 1) {
    return res.status(400).json({
      ok: false,
      error: 'This piece is currently out of stock.',
    });
  }

  const normalizedColor = typeof color === 'string' ? color.trim() : '';
  const careKitFlag = includeCareKit ? 1 : 0;

  const existing = db
    .prepare(
      'SELECT id, quantity, include_care_kit FROM cart_items WHERE session_id = ? AND product_key = ? AND color = ?'
    )
    .get(req.sessionId, product.product_key, normalizedColor);

  if (existing) {
    const nextQty = Math.min(product.stock, existing.quantity + parsedQty);
    const nextCareKit = careKitFlag || existing.include_care_kit;
    db.prepare(
      "UPDATE cart_items SET quantity = ?, include_care_kit = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(nextQty, nextCareKit, existing.id);
  } else {
    const clampedQty = Math.min(product.stock, parsedQty);
    db.prepare(
      'INSERT INTO cart_items (session_id, product_key, color, quantity, include_care_kit) VALUES (?, ?, ?, ?, ?)'
    ).run(
      req.sessionId,
      product.product_key,
      normalizedColor,
      clampedQty,
      careKitFlag
    );
  }

  return res.status(201).json({
    ok: true,
    message: 'Added to cart. Carry Confidence.',
    cart: buildCartPayload(req.sessionId),
  });
});

router.patch('/:id', (req, res) => {
  const itemId = Number.parseInt(req.params.id, 10);
  if (!Number.isInteger(itemId)) {
    return res.status(400).json({ ok: false, error: 'Invalid cart item id.' });
  }

  const existing = db
    .prepare(
      `
      SELECT c.id, c.quantity, c.include_care_kit, p.stock
      FROM cart_items c
      JOIN products p ON p.product_key = c.product_key
      WHERE c.id = ? AND c.session_id = ?
      `
    )
    .get(itemId, req.sessionId);

  if (!existing) {
    return res.status(404).json({ ok: false, error: 'Cart item not found.' });
  }

  const { quantity, includeCareKit } = req.body || {};

  if (quantity !== undefined) {
    const parsedQty = Number.parseInt(quantity, 10);
    if (!Number.isInteger(parsedQty)) {
      return res.status(400).json({ ok: false, error: 'Invalid quantity.' });
    }
    if (parsedQty <= 0) {
      db.prepare('DELETE FROM cart_items WHERE id = ? AND session_id = ?').run(
        itemId,
        req.sessionId
      );
      return res.json({ ok: true, cart: buildCartPayload(req.sessionId) });
    }
    const clampedQty = Math.min(existing.stock, Math.min(20, parsedQty));
    const nextCareKit =
      includeCareKit !== undefined
        ? includeCareKit
          ? 1
          : 0
        : existing.include_care_kit;
    db.prepare(
      "UPDATE cart_items SET quantity = ?, include_care_kit = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(clampedQty, nextCareKit, itemId);
  } else if (includeCareKit !== undefined) {
    db.prepare(
      "UPDATE cart_items SET include_care_kit = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(includeCareKit ? 1 : 0, itemId);
  }

  return res.json({
    ok: true,
    cart: buildCartPayload(req.sessionId),
  });
});

router.delete('/:id', (req, res) => {
  const itemId = Number.parseInt(req.params.id, 10);
  if (!Number.isInteger(itemId)) {
    return res.status(400).json({ ok: false, error: 'Invalid cart item id.' });
  }

  const result = db
    .prepare('DELETE FROM cart_items WHERE id = ? AND session_id = ?')
    .run(itemId, req.sessionId);

  if (result.changes === 0) {
    return res.status(404).json({ ok: false, error: 'Cart item not found.' });
  }

  return res.json({
    ok: true,
    cart: buildCartPayload(req.sessionId),
  });
});

router.delete('/', (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE session_id = ?').run(req.sessionId);
  res.json({
    ok: true,
    cart: buildCartPayload(req.sessionId),
  });
});

export default router;
