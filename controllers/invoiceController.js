const Invoice = require('../models/Invoice');
const Customer = require('../models/Customer');
const Employee = require('../models/Employee');

// Get all invoices (with role-based filtering)
const getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.findAll(req.user.role, req.user.id);
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get invoice by ID
const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    
    if (!invoice) {
      return res.status(404).json({ error: 'Hóa đơn không tồn tại' });
    }
    
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create invoice
const createInvoice = async (req, res) => {
  try {
    let customerId = req.body.customerId || null;
    let employeeId = req.body.employeeId;
    
    // If customer role, find their customerId
    if (req.user.role === 'customer' && !customerId) {
      const customer = await Customer.findByPhone(req.body.customerPhone || '');
      if (customer) {
        customerId = customer.customer_id;
      }
    }
    
    // If employee, find their employeeId
    if (!employeeId && (req.user.role === 'admin' || req.user.role === 'sale')) {
      // Try to find employee by user info or use provided employeeId
      // For now, require employeeId in request
      if (!employeeId) {
        return res.status(400).json({ error: 'Vui lòng cung cấp employeeId' });
      }
    }
    
    const { details, paymentMethod, note, saleDate } = req.body;
    
    if (!details || details.length === 0) {
      return res.status(400).json({ error: 'Vui lòng thêm ít nhất một sản phẩm' });
    }
    
    // Validate and format details
    const detailsFormatted = details.map(detail => ({
      variantId: detail.variantId,
      quantity: detail.quantity,
      unitPrice: detail.unitPrice
    }));
    
    const invoiceData = {
      invoiceCode: req.body.invoiceCode,
      customerId,
      employeeId,
      saleDate: saleDate || new Date(),
      details: detailsFormatted,
      paymentMethod: paymentMethod || 'cash',
      note: note || ''
    };
    
    const newInvoice = await Invoice.create(invoiceData);
    res.json(newInvoice);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update invoice
const updateInvoice = async (req, res) => {
  try {
    const invoiceData = {
      paymentMethod: req.body.paymentMethod,
      note: req.body.note || ''
    };
    
    const updatedInvoice = await Invoice.update(req.params.id, invoiceData);
    res.json(updatedInvoice);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete invoice
const deleteInvoice = async (req, res) => {
  try {
    const result = await Invoice.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice
};
