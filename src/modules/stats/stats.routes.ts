import { Router } from 'express';
import { StatsController } from './stats.controller';
import { authMiddleware, adminOnly } from '../../middleware/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.get('/me', StatsController.getMyStats);
router.get('/admin', adminOnly, StatsController.getAdminStats);

export default router;
