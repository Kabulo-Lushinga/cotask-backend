// src/services/authServices.js
// import db from '../models/index.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwtUtil.js';
/**
 * AuthService handles user authentication and registration.
 * It provides methods to register a new user, login an existing user,
 * and generate JWT tokens for authenticated users.
 */

export const register = async ({ email, password, role = 'employee' }) => {
  const existingUser = await db.User.findOne({ where: { email } });
  if (existingUser) throw new Error('User already exists');

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await db.User.create({
    email,
    password: hashedPassword,
    role
  });

  return user;
};

export const login = async ({ email, password }) => {
  const user = await db.User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = generateToken({ id: user.id, role: user.role });

  return { token, user };
};
