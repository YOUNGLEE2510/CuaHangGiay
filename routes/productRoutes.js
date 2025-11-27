const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllVariants,
  getVariantById,
  createVariant,
  updateVariant,
  deleteVariant
} = require('../controllers/productController');

// Product routes
// Get all products - public (no auth required)
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Create, update, delete - admin only
router.post('/', authenticateToken, authorize('admin'), createProduct);
router.put('/:id', authenticateToken, authorize('admin'), updateProduct);
router.delete('/:id', authenticateToken, authorize('admin'), deleteProduct);

// Variant routes
// Get all variants - public (no auth required)
router.get('/variants/all', getAllVariants);
router.get('/variants/:id', getVariantById);

// Create, update, delete variants - admin only
router.post('/variants', authenticateToken, authorize('admin'), createVariant);
router.put('/variants/:id', authenticateToken, authorize('admin'), updateVariant);
router.delete('/variants/:id', authenticateToken, authorize('admin'), deleteVariant);

module.exports = router;
