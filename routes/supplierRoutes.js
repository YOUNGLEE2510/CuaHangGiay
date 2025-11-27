const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier
} = require('../controllers/supplierController');

// All routes require authentication
router.use(authenticateToken);

// Get suppliers - admin, warehouse staff
router.get('/', authorize('admin', 'warehouse'), getAllSuppliers);
router.get('/:id', authorize('admin', 'warehouse'), getSupplierById);

// Create, update, delete - admin only
router.post('/', authorize('admin'), createSupplier);
router.put('/:id', authorize('admin'), updateSupplier);
router.delete('/:id', authorize('admin'), deleteSupplier);

module.exports = router;
