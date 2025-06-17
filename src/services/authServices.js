import bcrypt from 'bcrypt';
import db from '../models/index.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
}

export const register = async ({ email, password, role }) => {
  const existingUser = await db.User.findOne({ where: { email } });
  if (existingUser) throw new Error('Email already registered');

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await db.User.create({ email, password: hashedPassword, role });

  return user;
};

export const login = async ({ email, password }) => {
  const user = await db.User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const passwordValid = await bcrypt.compare(password, user.password);
  if (!passwordValid) throw new Error('Invalid credentials');

  const token = generateToken(user);
  return { token, user };
};
