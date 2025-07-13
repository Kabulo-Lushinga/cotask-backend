import jwt from 'jsonwebtoken';
import config from '../config/config.js';

export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log('Authorization Header:', authHeader); // 👈 add this

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized, token missing' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    console.log('Decoded Token:', decoded); // 👈 add this
    req.user = decoded;
    next();
  } catch (error) {
    console.error('JWT Error:', error.message); // 👈 log error
    res.status(403).json({ error: 'Invalid or expired token' });
  }
};

