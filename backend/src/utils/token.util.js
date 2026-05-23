import jwt from 'jsonwebtoken';
import config from '../config/config.js';

/**
 * Generates a JSON Web Token.
 * @param {object} payload - Payload to be signed in the token.
 * @param {string} expiresIn - Expiry duration.
 * @returns {string} Signed JWT.
 */
export const generateToken = (payload, expiresIn = config.jwt.expiresIn) => {
  return jwt.sign(payload, config.jwt.secret, { expiresIn });
};

/**
 * Verifies a JSON Web Token.
 * @param {string} token - JWT to verify.
 * @returns {object} Decoded token payload.
 */
export const verifyToken = (token) => {
  return jwt.verify(token, config.jwt.secret);
};
