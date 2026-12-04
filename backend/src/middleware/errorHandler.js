export function notFoundHandler(req, res) {
  res.status(404).json({
    ok: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  if (status >= 500) {
    console.error('[Luvia API Error]', err);
  }
  res.status(status).json({
    ok: false,
    error: err.message || 'Internal server error',
  });
}
