import { Router } from 'express';
import { protectRout } from '../middlewares/auth.middleware.js';
import { getUsers } from '../controllers/user.controller.js';

const router = Router();

router.get('/', protectRout, getUsers);

export default router;