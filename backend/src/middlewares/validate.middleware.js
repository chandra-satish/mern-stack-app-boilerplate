import Joi from 'joi';
import { sendError } from '../utils/response.util.js';

/**
 * Middleware that validates incoming requests against Joi schemas.
 * @param {object} schema - Schema containing body, query, and/or params validations.
 */
const validate = (schema) => (req, res, next) => {
  const validKeys = ['body', 'query', 'params'];
  
  const object = validKeys.reduce((obj, key) => {
    if (Object.prototype.hasOwnProperty.call(req, key)) {
      obj[key] = req[key];
    }
    return obj;
  }, {});

  const schemaToValidate = Joi.object(
    validKeys.reduce((obj, key) => {
      if (schema[key]) {
        obj[key] = schema[key];
      }
      return obj;
    }, {})
  );

  const { value, error } = schemaToValidate.validate(object, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true
  });

  if (error) {
    const errorDetails = error.details.map((detail) => {
      const fieldPath = detail.path.join('.').replace(/^(body|query|params)\./, '');
      return {
        field: fieldPath,
        message: detail.message
      };
    });
    return sendError(res, 'Validation failed', 400, errorDetails);
  }

  Object.assign(req, value);
  return next();
};

export default validate;
