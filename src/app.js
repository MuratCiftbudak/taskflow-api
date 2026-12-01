import express from 'express';
import taskRoutes from './routes/task-routes.js';
import reportRoutes from './routes/report-routes.js';
import { logger } from './middleware/logger.js';
import { errorHandler, notFound } from './middleware/error-handler.js';

export const app = express();
app.disable('x-powered-by');
app.use(logger);
app.use(express.json({ limit: '100kb' }));
app.get('/', (_req, res) => res.json({
  success: true,
  data: {
    name: 'Taskflow API',
    version: '1.0.0',
    health: '/health',
    tasks: '/api/v1/tasks',
    reports: '/api/v1/reports',
    documentation: 'See README.md and docs/API.md.',
  },
}));
app.get('/health', (_req, res) => res.json({ success: true, data: { status: 'ok' } }));
app.use('/api/v1/tasks', taskRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use(notFound);
app.use(errorHandler);
