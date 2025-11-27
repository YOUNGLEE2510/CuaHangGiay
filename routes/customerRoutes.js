const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require('../controllers/customerController');

// All routes require authentication
router.use(authenticateToken);

// Get customers - admin and sale
router.get('/', authorize('admin', 'sale'), getAllCustomers);
router.get('/:id', authorize('admin', 'sale'), getCustomerById);

// Create and update - admin and sale
router.post('/', authorize('admin', 'sale'), createCustomer);
router.put('/:id', authorize('admin', 'sale'), updateCustomer);

// Delete - admin only
router.delete('/:id', authorize('admin'), deleteCustomer);

module.exports = router;
