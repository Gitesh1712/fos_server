const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err?.name === 'ValidationError') {
    return res?.status(400)?.json({
      error: 'Validation Error',
      details: err?.message
    });
  }

  if (err?.code === 'ER_DUP_ENTRY') {
    return res?.status(409)?.json({
      error: 'Duplicate entry',
      message: 'Resource already exists'
    });
  }

  if (err?.code === 'ER_NO_REFERENCED_ROW_2') {
    return res?.status(400)?.json({
      error: 'Invalid reference',
      message: 'Referenced resource does not exist'
    });
  }

  res?.status(err?.status || 500)?.json({
    error: err?.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err?.stack })
  });
};

module.exports = errorHandler;