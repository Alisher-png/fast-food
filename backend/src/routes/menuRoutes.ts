import { Router } from 'express';
import { listCategories, listMenuItems, getMenuItem } from '../controllers/menuController';

const router = Router();

router.get('/categories', listCategories);
router.get('/', listMenuItems);
router.get('/:slug', getMenuItem);

export default router;
