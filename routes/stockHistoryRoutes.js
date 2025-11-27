const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllStockHistory,
  getStockHistoryByVariantId
} = require('../controllers/stockHistoryController');

// All routes require authentication
router.use(authenticateToken);

// Get stock history - admin, warehouse, sale
router.get('/', authorize('admin', 'warehouse', 'sale'), getAllStockHistory);
router.get('/variant/:variantId', authorize('admin', 'warehouse', 'sale'), getStockHistoryByVariantId);

module.exports = router;
