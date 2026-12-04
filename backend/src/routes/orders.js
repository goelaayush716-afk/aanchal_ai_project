import crypto from 'node:crypto';
import { Router } from 'express';
import db from '../db/database.js';
import { CARE_KIT_PRICE_INR, formatInr } from './cart.js';

const router = Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateOrderNumber() {
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `LUV-2026-${suffix}`;
}

router.post('/', (req, res) => {
  const {
    customerName = '',
    customerEmail = '',
    customerPhone = '',
    shippingAddress = '',
    city = '',
    postalCode = '',
  } = req.body || {};

  const name = String(customerName).trim();
  const email = String(customerEmail).trim().toLowerCase();
  const phone = String(customerPhone).trim();
  const address = String(shippingAddress).trim();
  const cleanCity = String(city).trim();
  const cleanPostal = String(postalCode).trim();

  if (!name || name.length < 2) {
    return res
      .status(400)
      .json({ ok: false, error: 'Please provide your full name.' });
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return res
      .status(400)
      .json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (!address || address.length < 5) {
    return res
      .status(400)
      .json({ ok: false, error: 'Please provide a shipping address.' });
  }

  const cartRows = db
    .prepare(
      `
      SELECT
        c.id,
        c.product_key,
        c.color,
        c.quantity,
        c.include_care_kit,
        p.title,
        p.price_inr,
        p.stock
      FROM cart_items c
      JOIN products p ON p.product_key = c.product_key
      WHERE c.session_id = ?
      `
    )
    .all(req.sessionId);

  if (cartRows.length === 0) {
    return res.status(400).json({
      ok: false,
      error: 'Your shopping bag is empty.',
    });
  }

  let subtotalInr = 0;
  let careKitInr = 0;

  for (const row of cartRows) {
    if (row.stock < row.quantity) {
      return res.status(400).json({
        ok: false,
        error: `Insufficient stock for ${row.title}. Only ${row.stock} remaining.`,
      });
    }
    subtotalInr += row.price_inr * row.quantity;
    if (row.include_care_kit) {
      careKitInr += CARE_KIT_PRICE_INR * row.quantity;
    }
  }

  const totalInr = subtotalInr + careKitInr;
  const orderNumber = generateOrderNumber();

  db.exec('BEGIN');
  try {
    const orderResult = db
      .prepare(
        `
        INSERT INTO orders (
          order_number, session_id, customer_name, customer_email, customer_phone,
          shipping_address, city, postal_code, subtotal_inr, care_kit_inr, total_inr
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `
      )
      .run(
        orderNumber,
        req.sessionId,
        name,
        email,
        phone,
        address,
        cleanCity,
        cleanPostal,
        subtotalInr,
        careKitInr,
        totalInr
      );

    const orderId = Number(orderResult.lastInsertRowid);
    const insertItem = db.prepare(
      `
      INSERT INTO order_items (
        order_id, product_key, product_title, color, unit_price_inr, quantity, include_care_kit
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `
    );
    const decrementStock = db.prepare(
      'UPDATE products SET stock = stock - ? WHERE product_key = ?'
    );

    for (const row of cartRows) {
      insertItem.run(
        orderId,
        row.product_key,
        row.title,
        row.color,
        row.price_inr,
        row.quantity,
        row.include_care_kit
      );
      decrementStock.run(row.quantity, row.product_key);
    }

    db.prepare('DELETE FROM cart_items WHERE session_id = ?').run(req.sessionId);
    db.exec('COMMIT');

    return res.status(201).json({
      ok: true,
      message: 'Order confirmed. Carry Confidence.',
      order: {
        orderNumber,
        customerName: name,
        customerEmail: email,
        subtotalInr,
        careKitInr,
        totalInr,
        total: formatInr(totalInr),
        status: 'confirmed',
        items: cartRows.map((row) => ({
          productKey: row.product_key,
          title: row.title,
          color: row.color,
          quantity: row.quantity,
          includeCareKit: Boolean(row.include_care_kit),
          unitPriceInr: row.price_inr,
        })),
      },
    });
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
});

router.get('/:orderNumber', (req, res) => {
  const order = db
    .prepare('SELECT * FROM orders WHERE order_number = ? AND session_id = ?')
    .get(req.params.orderNumber, req.sessionId);

  if (!order) {
    return res.status(404).json({ ok: false, error: 'Order not found.' });
  }

  const items = db
    .prepare('SELECT * FROM order_items WHERE order_id = ?')
    .all(order.id);

  return res.json({
    ok: true,
    order: {
      orderNumber: order.order_number,
      customerName: order.customer_name,
      customerEmail: order.customer_email,
      shippingAddress: order.shipping_address,
      city: order.city,
      postalCode: order.postal_code,
      subtotalInr: order.subtotal_inr,
      careKitInr: order.care_kit_inr,
      totalInr: order.total_inr,
      total: formatInr(order.total_inr),
      status: order.status,
      createdAt: order.created_at,
      items: items.map((item) => ({
        productKey: item.product_key,
        title: item.product_title,
        color: item.color,
        quantity: item.quantity,
        includeCareKit: Boolean(item.include_care_kit),
        unitPriceInr: item.unit_price_inr,
      })),
    },
  });
});

export default router;
