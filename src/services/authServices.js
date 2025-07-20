import db from '../models/index.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwtUtil.js';

/**
 * AuthService handles user authentication and registration.
 * It provides methods to register a new user, login an existing user,
 * get the current user profile, and return a logout message.
 */

export const register = async ({ name, email, password, role = 'employee' }) => {
  const existingUser = await db.User.findOne({ where: { email } });
  if (existingUser) throw new Error('User already exists');

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await db.User.create({
    name,
    email,
    password: hashedPassword,
    role,
  });

   // ✅ Generate token after successful registration
  const token = generateToken({ id: user.id, name: user.name, role: user.role });

   // ✅ Return both user and token to match login()
  return { user, token };
};

export const login = async ({ email, password }) => {
  const user = await db.User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid credentials');

  const token = generateToken({ id: user.id, role: user.role });

  return { token, user };
};

export const getUserById = async (id) => {
  const user = await db.User.findByPk(id, {
    attributes: { exclude: ['password'] },
  });
  if (!user) throw new Error('User not found');
  return user;
};

export const logout = async () => {
  return { message: 'Successfully logged out (client must delete token)' };
};

export const getCurrentUserProfile = async (userId) => {
  const user = await getUserById(userId);
  return user;
};