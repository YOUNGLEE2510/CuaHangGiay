const express = require('express');
const router = express.Router();
const { authenticateToken, authorize } = require('../middleware/auth');
const {
  getAllInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice
} = require('../controllers/invoiceController');

// All routes require authentication
router.use(authenticateToken);

// Get invoices - all authenticated users (with role-based filtering)
router.get('/', getAllInvoices);
router.get('/:id', getInvoiceById);

// Create invoice - admin, sale and customer
router.post('/', authorize('admin', 'sale', 'customer'), createInvoice);

// Update invoice - admin and sale
router.put('/:id', authorize('admin', 'sale'), updateInvoice);

// Delete invoice - admin only
router.delete('/:id', authorize('admin'), deleteInvoice);

module.exports = router;
