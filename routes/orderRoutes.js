const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
} = require('../controllers/orderController');

// All routes require authentication
router.use(authenticateToken);

// Get orders - all authenticated users (with role-based filtering)
router.get('/', getAllOrders);
router.get('/:id', getOrderById);

// Create order - sale and customer
router.post('/', authorize('sale', 'customer'), createOrder);

// Update order - admin and sale
router.put('/:id', authorize('admin', 'sale'), updateOrder);

// Delete order - admin only
router.delete('/:id', authorize('admin'), deleteOrder);

module.exports = router;
