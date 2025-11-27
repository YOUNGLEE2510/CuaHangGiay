const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Initialize admin user if not exists
const initializeData = async () => {
  try {
    // Check if admin user exists
    const adminUser = await User.findByUsername('admin');
    
    if (!adminUser) {
      const userData = {
        username: 'admin',
        password: 'admin123',
        fullName: 'Quản Trị Viên',
        email: 'admin@cuahanggiay.com',
        phone: '0123456789',
        role: 'admin',
        status: true
      };
      
      await User.create(userData);
      console.log('✅ Đã tạo tài khoản admin mặc định: admin / admin123');
    } else {
      console.log('ℹ️  Tài khoản admin đã tồn tại');
    }
  } catch (error) {
    console.error('❌ Lỗi khi khởi tạo dữ liệu:', error.message);
  }
};

module.exports = { initializeData };
