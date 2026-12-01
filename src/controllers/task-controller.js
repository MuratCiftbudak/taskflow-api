import { taskService } from '../services/task-service.js';

export const taskController = {
  async create(req, res) {
    const task = await taskService.create(req.body);
    res.status(201).json({ success: true, data: task });
  },
  async list(req, res) {
    const result = await taskService.list(req.query);
    res.json({ success: true, ...result });
  },
  async get(req, res) {
    res.json({ success: true, data: await taskService.get(req.params.id) });
  },
  async update(req, res) {
    res.json({ success: true, data: await taskService.update(req.params.id, req.body) });
  },
  async remove(req, res) {
    await taskService.remove(req.params.id);
    res.status(204).end();
  },
};
