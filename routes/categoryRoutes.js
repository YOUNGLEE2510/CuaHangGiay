const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

// Get all categories - public (no auth required)
router.get('/', getAllCategories);
router.get('/:id', getCategoryById);

// Create, update, delete - admin only
router.post('/', authenticateToken, authorize('admin'), createCategory);
router.put('/:id', authenticateToken, authorize('admin'), updateCategory);
router.delete('/:id', authenticateToken, authorize('admin'), deleteCategory);

module.exports = router;

