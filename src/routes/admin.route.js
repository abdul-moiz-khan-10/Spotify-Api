import { Router } from 'express';
import { adminRout, protectRout } from '../middlewares/auth.middleware.js';
import { createAlbum, createSong, deleteAlbum, deleteSong, checkAdmin } from '../controllers/admin.controller.js';

const router = Router();

router.use(protectRout, adminRout);

router.get('/check', checkAdmin);

router.post('/songs', createSong);
router.delete('/songs/:id', deleteSong);

router.post('/albums', createAlbum);
router.delete('/albums/:id', deleteAlbum);

export default router;