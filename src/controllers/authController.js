import * as authService from '../services/authServices.js';

export const register = async (req, res) => {
  try {
    // Register and login in one step
    const { user, token } = await authService.register(req.body);

    res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await authService.getUserById(req.user.id);
    res.json({ success: true, user });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { token, user } = await authService.login(req.body);

    res.status(200).json({
      token,
      user: {
        id: user.id,
        name: user.name,          
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

export const logout = (req, res) => {
  // For stateless JWT, logout is handled client-side by deleting the token
  res.status(200).json({ message: 'Logged out successfully' });
}