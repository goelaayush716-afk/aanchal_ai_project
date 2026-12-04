import { Router } from 'express';
import db from '../db/database.js';

const router = Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/subscribe', (req, res) => {
  const rawEmail = req.body?.email;
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';

  if (!email || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter a valid email address.',
    });
  }

  const existing = db
    .prepare('SELECT id FROM vip_subscribers WHERE email = ?')
    .get(email);

  if (existing) {
    return res.status(200).json({
      ok: true,
      alreadySubscribed: true,
      message: 'You are already part of the Inner Circle. Carry Confidence.',
    });
  }

  db.prepare('INSERT INTO vip_subscribers (email) VALUES (?)').run(email);

  return res.status(201).json({
    ok: true,
    alreadySubscribed: false,
    message: 'Welcome to the Inner Circle. Carry Confidence.',
  });
});

router.get('/status', (_req, res) => {
  const { count } = db
    .prepare('SELECT COUNT(*) AS count FROM vip_subscribers')
    .get();

  res.json({
    ok: true,
    memberCount: count,
  });
});

export default router;
