import { HttpError } from '../utils/http-error.js';

export function notFound(req, _res, next) {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(error, _req, res, _next) {
  if (res.headersSent) return;
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    success: false,
    error: {
      message: status === 500 ? 'Internal server error.' : error.message,
      ...(error.details ? { details: error.details } : {}),
    },
  });
}
