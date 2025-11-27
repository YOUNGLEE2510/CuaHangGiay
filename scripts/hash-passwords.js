const bcrypt = require('bcryptjs');
const { query } = require('../config/database');

async function hashAllPasswords() {
  try {
    console.log('🔄 Đang hash lại tất cả mật khẩu...');
    
    // Get all users
    const users = await query('SELECT user_id, username, password_hash FROM users');
    
    console.log(`📋 Tìm thấy ${users.length} người dùng`);
    
    for (const user of users) {
      // Check if password is already hashed (bcrypt hashes start with $2a$, $2b$, or $2y$)
      const isHashed = user.password_hash && (
        user.password_hash.startsWith('$2a$') ||
        user.password_hash.startsWith('$2b$') ||
        user.password_hash.startsWith('$2y$')
      );
      
      if (!isHashed) {
        // Hash the plain text password
        const hashedPassword = await bcrypt.hash(user.password_hash, 10);
        
        // Update in database
        await query(
          'UPDATE users SET password_hash = ? WHERE user_id = ?',
          [hashedPassword, user.user_id]
        );
        
        console.log(`✅ Đã hash mật khẩu cho user: ${user.username}`);
      } else {
        console.log(`⏭️  User ${user.username} đã có password được hash, bỏ qua`);
      }
    }
    
    console.log('✅ Hoàn tất hash mật khẩu!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi:', error);
    process.exit(1);
  }
}

hashAllPasswords();


