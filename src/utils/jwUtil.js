import jwt from 'jsonwebtoken';
import config from '../config/config.js'; // assumes your JWT secret is in here

/**
 * Generates a JWT for the given payload.
 * @param {Object} payload - The data you want to embed (e.g., user id, role).
 * @returns {string} - Signed JWT token.
 */
export const generateToken = (payload) => {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn || '1h',
  });
};

/**
 * Verifies a JWT and returns the decoded payload.
 * @param {string} token - The token to verify.
 * @returns {Object} - Decoded payload.
 * @throws {Error} - If the token is invalid or expired.
 */
export const verifyToken = (token) => {
  return jwt.verify(token, config.jwt.secret);
};
