// src/controllers/userController.js
import { Op } from 'sequelize';
import db from "../models/index.js";
import bcrypt from 'bcrypt';
const User = db.User;

// Centralized ENUM values
const ROLES = {
  EMPLOYEE: 'employee',
  SUPERVISOR: 'supervisor',
  ADMIN: 'admin',
};

export const createUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    const defaultPassword = 'password123'; // ⚠️ You may want to generate random ones later
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    const newUser = await User.create({
      name,
      email,
      role,
      password: hashedPassword
    });

    res.status(201).json({ 
      message: 'User created successfully', 
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      },
      defaultPassword
    });

  } catch (err) {
    res.status(500).json({ message: 'Failed to create user', error: err.message });
  }
};

export const updateName = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.update({ name });

    res.status(200).json({ message: 'Name updated successfully', name });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update name', error: err.message });
  }
};


// Get ALL users (admin only)
export const getAllUsers = async (_req, res) => {
  try {
    const users = await db.User.findAll(); // no filter
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
};

// Get all employees and supervisors (excluding admins)
export const getAllEmployees = async (_req, res) => {
  try {
    const employees = await User.findAll({
      where: {
        role: {
          [Op.in]: [ROLES.EMPLOYEE, ROLES.SUPERVISOR]
        }
      },
      attributes: ['id', 'name', 'email', 'role'],
    });
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch employees', error: err.message });
  }
};

// Get a user by ID
export const getEmployeeById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user', error: err.message });
  }
};

// Promote employee to supervisor
export const promoteEmployee = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.update({ role: ROLES.SUPERVISOR });
    res.status(200).json({ message: 'User promoted to supervisor' });
  } catch (err) {
    res.status(500).json({ message: 'Promotion failed', error: err.message });
  }
};

// Demote supervisor to employee
export const demoteEmployee = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.update({ role: ROLES.EMPLOYEE });
    res.status(200).json({ message: 'User demoted to employee' });
  } catch (err) {
    res.status(500).json({ message: 'Demotion failed', error: err.message });
  }
};

// Update user
export const updateEmployee = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.update(req.body);
    res.status(200).json({ message: 'User updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
};

// Delete user
export const deleteEmployee = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await user.destroy();
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Deletion failed', error: err.message });
  }
};
