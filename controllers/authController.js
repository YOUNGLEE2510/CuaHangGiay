const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Customer = require('../models/Customer');
const { JWT_SECRET } = require('../middleware/auth');
const { revokeToken } = require('../middleware/auth');

// Register new customer
const register = async (req, res) => {
  try {
    const { username, password, fullName, email, phone, address } = req.body;
    
    // Validate
    if (!username || !password || !fullName || !phone) {
      return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin' });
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
    
    // Create user
    const userData = {
      username,
      password,
      fullName,
      email: email || null,
      phone,
      role: 'customer',
      status: true
    };
    
    const newUser = await User.create(userData);
    
    // Create customer
    const customerData = {
      name: fullName,
      phone,
      email: email || '',
      address: address || ''
    };
    
    await Customer.create(customerData);
    
    // Generate token
    const token = jwt.sign(
      { id: newUser.user_id, username: newUser.username, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      token,
      user: {
        id: newUser.user_id,
        username: newUser.username,
        fullName: newUser.full_name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Vui lòng nhập tên đăng nhập và mật khẩu' });
    }
    
    const user = await User.findByUsername(username);
    
    if (!user) {
      return res.status(401).json({ error: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }
    
    if (!user.status) {
      return res.status(401).json({ error: 'Tài khoản đã bị khóa' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }
    
    // Generate token
    const token = jwt.sign(
      { id: user.user_id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      token,
      user: {
        id: user.user_id,
        username: user.username,
        fullName: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get current user
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ error: 'Người dùng không tồn tại' });
    }
    
    res.json({
      id: user.user_id,
      username: user.username,
      fullName: user.full_name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Logout (revoke token)
const logout = async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(400).json({ error: 'Không có token để đăng xuất' });
    const ok = revokeToken(token);
    if (ok) return res.json({ message: 'Đăng xuất thành công' });
    return res.status(500).json({ error: 'Không thể đăng xuất' });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  register,
  login,
  getMe,
  logout
};
