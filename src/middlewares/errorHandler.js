function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const details = process.env.NODE_ENV === 'development' ? err.stack : undefined;

  const payload = { success: false, message };
  if (details) payload.details = details;

  res.status(status).json(payload);
}

module.exports = { errorHandler };

