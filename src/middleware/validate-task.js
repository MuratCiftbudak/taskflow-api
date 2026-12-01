import { HttpError } from '../utils/http-error.js';

const allowedFields = new Set(['title', 'description', 'status', 'priority', 'assignee', 'project']);
const statuses = new Set(['pending', 'in_progress', 'completed']);
const priorities = new Set(['low', 'medium', 'high']);

export function validateTask({ partial = false } = {}) {
  return (req, _res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return next(new HttpError(400, 'Request body must be a JSON object.'));
    }
    const errors = [];
    const keys = Object.keys(body);
    const unknown = keys.filter((key) => !allowedFields.has(key));
    if (unknown.length) errors.push({ field: 'body', message: `Unknown field(s): ${unknown.join(', ')}.` });
    if (!partial && !Object.hasOwn(body, 'title')) errors.push({ field: 'title', message: 'Title is required.' });
    if (partial && keys.length === 0) errors.push({ field: 'body', message: 'At least one field is required.' });

    if (Object.hasOwn(body, 'title')) {
      if (typeof body.title !== 'string' || !body.title.trim()) errors.push({ field: 'title', message: 'Title must be a non-empty string.' });
      else if (body.title.trim().length > 200) errors.push({ field: 'title', message: 'Title must be at most 200 characters.' });
    }
    if (Object.hasOwn(body, 'description') && (typeof body.description !== 'string' || body.description.length > 5000)) {
      errors.push({ field: 'description', message: 'Description must be a string of at most 5000 characters.' });
    }
    for (const field of ['assignee', 'project']) {
      if (Object.hasOwn(body, field) && (typeof body[field] !== 'string' || body[field].trim().length > 120)) {
        errors.push({ field, message: `${field} must be a string of at most 120 characters.` });
      }
    }
    if (Object.hasOwn(body, 'status') && !statuses.has(body.status)) {
      errors.push({ field: 'status', message: 'Status must be pending, in_progress, or completed.' });
    }
    if (Object.hasOwn(body, 'priority') && !priorities.has(body.priority)) {
      errors.push({ field: 'priority', message: 'Priority must be low, medium, or high.' });
    }
    if (errors.length) return next(new HttpError(400, 'Validation failed.', errors));
    if (body.title) body.title = body.title.trim();
    for (const field of ['assignee', 'project']) if (body[field]) body[field] = body[field].trim();
    next();
  };
}
