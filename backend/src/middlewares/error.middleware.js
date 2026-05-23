import logger from '../utils/logger.js';
import { sendError } from '../utils/response.util.js';

/**
 * Express error-handling middleware.
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  logger.error(err.stack || err.message || err);

  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    return sendError(res, message, 404);
  }

  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    const fields = Object.keys(err.keyValue || {});
    const errors = fields.map((field) => ({
      field,
      message: `The ${field} already exists. Please use another value.`
    }));
    return sendError(res, message, 400, errors);
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((val) => ({
      field: val.path,
      message: val.message
    }));
    return sendError(res, 'Validation Error', 400, errors);
  }

  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 'Invalid token. Please authenticate again.', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return sendError(res, 'Token has expired. Please log in again.', 401);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return sendError(
    res,
    message,
    statusCode,
    process.env.NODE_ENV === 'development' ? { stack: err.stack } : null
  );
};

export default errorHandler;
