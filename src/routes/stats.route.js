import { Router } from 'express';
import { protectRout, adminRout } from '../middlewares/auth.middleware.js';
import { getStats } from '../controllers/stats.controller.js';

const router = Router();

router.get('/', protectRout, adminRout, getStats);
export default router;