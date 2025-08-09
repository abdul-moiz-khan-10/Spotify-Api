import { Router } from 'express';
import { login, logout, singup } from '../controllers/auth.controller.js';
import { protectRout } from '../middlewares/auth.middleware.js'

const router = Router();

router.post('/singup', singup)
router.post('/login', login);
router.post('/logout', protectRout, logout)

export default router;