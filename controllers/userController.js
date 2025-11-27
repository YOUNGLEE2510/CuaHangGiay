const User = require('../models/User');

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'Người dùng không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create user
const createUser = async (req, res) => {
  try {
    const { username, password, fullName, email, phone, role, status } = req.body;
    
    if (!username || !password || !fullName) {
      return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin (username, password, fullName)' });
    }
    
    // Check if username exists
    const existingUser = await User.findByUsername(username);
    if (existingUser) {
      return res.status(400).json({ error: 'Tên đăng nhập đã tồn tại' });
    }
    
    // Check if email exists (if provided)
    if (email) {
      const existingEmail = await User.findByEmail(email);
      if (existingEmail) {
        return res.status(400).json({ error: 'Email đã được sử dụng' });
      }
    }
    
    // Validate role
    const validRoles = ['admin', 'warehouse', 'sale', 'customer'];
    const userRole = role || 'customer';
    if (!validRoles.includes(userRole)) {
      return res.status(400).json({ error: `Role không hợp lệ. Phải là một trong: ${validRoles.join(', ')}` });
    }
    
    const userData = {
      username,
      password,
      fullName,
      email: email || null,
      phone: phone || null,
      role: userRole,
      status: status !== undefined ? status : true
    };
    
    const newUser = await User.create(userData);
    res.json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const { fullName, email, phone, role, status, password } = req.body;
    
    // Validate role if provided
    if (role) {
      const validRoles = ['admin', 'warehouse', 'sale', 'customer'];
      if (!validRoles.includes(role)) {
        return res.status(400).json({ error: `Role không hợp lệ. Phải là một trong: ${validRoles.join(', ')}` });
      }
    }
    
    // Check email uniqueness if provided
    if (email) {
      const existingEmail = await User.findByEmail(email);
      if (existingEmail && existingEmail.user_id != req.params.id) {
        return res.status(400).json({ error: 'Email đã được sử dụng bởi người dùng khác' });
      }
    }
    
    const userData = {
      fullName,
      email,
      phone,
      role,
      status,
      password
    };
    
    const updatedUser = await User.update(req.params.id, userData);
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const result = await User.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
