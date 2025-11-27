const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const { getStats } = require('../controllers/statsController');

// Get stats - admin, sales staff, warehouse staff
router.get('/', authenticateToken, authorize('admin', 'sale', 'warehouse'), getStats);

module.exports = router;
