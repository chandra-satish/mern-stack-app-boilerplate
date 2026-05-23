/**
 * Sends a standardized success response.
 * @param {object} res - Express response object.
 * @param {string} message - Success message.
 * @param {any} data - Response payload.
 * @param {number} statusCode - HTTP status code.
 */
export const sendSuccess = (res, message = 'Success', data = null, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Sends a standardized error response.
 * @param {object} res - Express response object.
 * @param {string} message - Error description.
 * @param {number} statusCode - HTTP status code.
 * @param {any} errors - Detailed errors (e.g. validation issues).
 */
export const sendError = (res, message = 'Error', statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message
  };
  if (errors) {
    response.errors = errors;
  }
  return res.status(statusCode).json(response);
};
