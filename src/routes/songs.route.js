import { Router } from 'express';
import { adminRout, protectRout } from '../middlewares/auth.middleware.js';
import { getAllSongs, getFeaturedSongs, getMadeForYouSongs, getTrendingSongs } from '../controllers/song.controller.js';

const router = Router();

router.get('/', protectRout, adminRout, getAllSongs);
router.get('/featured', getFeaturedSongs);
router.get('/made-for-you', getMadeForYouSongs);
router.get('/trending', getTrendingSongs);

export default router;