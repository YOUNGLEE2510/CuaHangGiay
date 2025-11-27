const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { register, login, getMe } = require('../controllers/authController');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected route
router.get('/me', authenticateToken, getMe);

// Logout (protected) - revokes token
const { logout } = require('../controllers/authController');
router.post('/logout', authenticateToken, logout);

module.exports = router;

