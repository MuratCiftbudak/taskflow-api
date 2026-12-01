import { Router } from 'express';
import { reportController } from '../controllers/report-controller.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();
router.get('/completed', asyncHandler(reportController.completed));
router.get('/pending', asyncHandler(reportController.pending));
router.get('/summary', asyncHandler(reportController.summary));
export default router;
