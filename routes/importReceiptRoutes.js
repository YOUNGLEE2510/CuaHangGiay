const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllImportReceipts,
  getImportReceiptById,
  createImportReceipt,
  updateImportReceipt,
  deleteImportReceipt
} = require('../controllers/importReceiptController');

// All routes require authentication
router.use(authenticateToken);

// Get receipts - admin, warehouse
router.get('/', authorize('admin', 'warehouse'), getAllImportReceipts);
router.get('/:id', authorize('admin', 'warehouse'), getImportReceiptById);

// Create - admin, warehouse
router.post('/', authorize('admin', 'warehouse'), createImportReceipt);

// Update, delete - admin only
router.put('/:id', authorize('admin'), updateImportReceipt);
router.delete('/:id', authorize('admin'), deleteImportReceipt);

module.exports = router;
