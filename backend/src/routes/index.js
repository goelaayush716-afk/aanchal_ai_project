import { Router } from 'express';
import cartRoutes from './cart.js';
import orderRoutes from './orders.js';
import productRoutes from './products.js';
import testimonialRoutes from './testimonials.js';
import vipRoutes from './vip.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'luvia-backend',
    timestamp: new Date().toISOString(),
  });
});

router.use('/', productRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/vip', vipRoutes);
router.use('/cart', cartRoutes);
router.use('/orders', orderRoutes);

export default router;
