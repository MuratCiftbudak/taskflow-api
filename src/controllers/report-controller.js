import { taskService } from '../services/task-service.js';

export const reportController = {
  async completed(_req, res) {
    const summary = await taskService.reports();
    res.json({ success: true, data: { count: summary.completedTasks } });
  },
  async pending(_req, res) {
    const summary = await taskService.reports();
    res.json({ success: true, data: { count: summary.pendingTasks } });
  },
  async summary(_req, res) {
    res.json({ success: true, data: await taskService.reports() });
  },
};
