import { Router } from 'express';
import { taskController } from '../controllers/task-controller.js';
import { validateTask } from '../middleware/validate-task.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();
router.post('/', validateTask(), asyncHandler(taskController.create));
router.get('/', asyncHandler(taskController.list));
router.get('/:id', asyncHandler(taskController.get));
router.patch('/:id', validateTask({ partial: true }), asyncHandler(taskController.update));
router.delete('/:id', asyncHandler(taskController.remove));
export default router;
