function errorHandler(err, req, res, next) {
  // Keep this small and readable for students.
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    error: err.message || 'Internal server error',
  });
}

module.exports = errorHandler;
