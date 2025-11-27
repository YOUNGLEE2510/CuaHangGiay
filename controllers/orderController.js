// Keep for backward compatibility - redirects to Invoice
const Invoice = require('../models/Invoice');
const Customer = require('../models/Customer');

// Get all orders (backward compatibility)
const getAllOrders = async (req, res) => {
  try {
    const invoices = await Invoice.findAll(req.user.role, req.user.id);
    // Convert invoices to orders format for backward compatibility
    const orders = invoices.map(invoice => ({
      id: invoice.id,
      customerId: invoice.customer_id,
      items: invoice.details.map(d => ({
        productId: d.product_id,
        quantity: d.quantity,
        price: d.price
      })),
      totalAmount: invoice.total_amount,
      status: invoice.status,
      paymentMethod: invoice.payment_method,
      notes: invoice.notes,
      createdAt: invoice.created_at,
      updatedAt: invoice.updated_at
    }));
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get order by ID (backward compatibility)
const getOrderById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ error: 'Đơn hàng không tồn tại' });
    }
    
    // Check if customer can access
    if (req.user.role === 'customer') {
      const customer = await Customer.findByUserId(req.user.id);
      if (!customer || invoice.customer_id !== customer.id) {
        return res.status(403).json({ error: 'Không có quyền truy cập đơn hàng này' });
      }
    }
    
    res.json({
      id: invoice.id,
      customerId: invoice.customer_id,
      items: invoice.details.map(d => ({
        productId: d.product_id,
        quantity: d.quantity,
        price: d.price
      })),
      totalAmount: invoice.total_amount,
      status: invoice.status,
      paymentMethod: invoice.payment_method,
      notes: invoice.notes,
      createdAt: invoice.created_at,
      updatedAt: invoice.updated_at
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create order (backward compatibility)
const createOrder = async (req, res) => {
  try {
    // Redirect to invoice creation
    const InvoiceController = require('./invoiceController');
    return await InvoiceController.createInvoice(req, res);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update order (backward compatibility)
const updateOrder = async (req, res) => {
  try {
    const InvoiceController = require('./invoiceController');
    return await InvoiceController.updateInvoice(req, res);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete order (backward compatibility)
const deleteOrder = async (req, res) => {
  try {
    const InvoiceController = require('./invoiceController');
    return await InvoiceController.deleteInvoice(req, res);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};