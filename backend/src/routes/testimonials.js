import { Router } from 'express';
import db from '../db/database.js';

const router = Router();

router.get('/', (_req, res) => {
  const rows = db
    .prepare('SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC')
    .all();

  res.json({
    ok: true,
    testimonials: rows.map((row) => ({
      id: row.id,
      quote: row.quote,
      author: row.author,
      title: row.title,
      rating: row.rating,
    })),
  });
});

export default router;
