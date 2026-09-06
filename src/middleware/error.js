const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const errorCode = err.errorCode || 'INTERNAL_SERVER_ERROR';

  res.status(status).json({
    success: false,
    message,
    errorCode,
    errors: err.errors || []
  });
};

module.exports = {
  errorHandler
};
