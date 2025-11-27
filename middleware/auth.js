const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Map old role names to new ones for backward compatibility
const mapRole = (role) => {
  const roleMap = {
    'admin': 'admin',
    'sales_staff': 'sale',
    'warehouse_staff': 'warehouse',
    'warehouse': 'warehouse',
    'sale': 'sale',
    'customer': 'customer'
  };
  return roleMap[role] || role;
};

// Authenticate token middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  // Debug logging
  console.log('🔍 Auth check for:', req.method, req.path);
  console.log('   Authorization header:', authHeader ? 'Present' : 'Missing');
  
  const token = authHeader && authHeader.split(' ')[1];

  // Check blacklist
  if (token && tokenBlacklist.has(token)) {
    console.log('   ❌ Token revoked (blacklisted)');
    return res.status(401).json({ error: 'Token đã bị thu hồi, vui lòng đăng nhập lại' });
  }

  if (!token) {
    console.log('   ❌ No token found');
    return res.status(401).json({ error: 'Không có token xác thực' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.log('   ❌ Token invalid:', err.message);
      return res.status(403).json({ error: 'Token không hợp lệ' });
    }
    // Map role to new format
    user.role = mapRole(user.role);
    req.user = user;
    console.log('   ✅ Token valid, user:', user.username, 'role:', user.role);
    next();
  });
};

// Authorize by roles middleware (supports both old and new role names)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Chưa xác thực' });
    }
    
    // Map user role to new format
    const userRole = mapRole(req.user.role);
    
    // Map all allowed roles to new format
    const mappedRoles = roles.map(role => mapRole(role));
    
    if (!mappedRoles.includes(userRole)) {
      return res.status(403).json({ error: 'Không có quyền truy cập' });
    }
    next();
  };
};

// Simple in-memory blacklist for revoked tokens
// Note: this is not persistent and will be cleared on server restart.
const tokenBlacklist = new Set();

function revokeToken(token) {
  if (!token) return false;
  tokenBlacklist.add(token);
  return true;
}

function isTokenRevoked(token) {
  return tokenBlacklist.has(token);
}

module.exports = {
  authenticateToken,
  authorize,
  JWT_SECRET,
  mapRole,
  revokeToken,
  isTokenRevoked
};

