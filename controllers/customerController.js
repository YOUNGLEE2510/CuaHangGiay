const Customer = require('../models/Customer');

// Get all customers
const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get customer by ID
const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (customer) {
      res.json(customer);
    } else {
      res.status(404).json({ error: 'Khách hàng không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create customer
const createCustomer = async (req, res) => {
  try {
    const customerData = {
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email || '',
      address: req.body.address || ''
    };
    
    const newCustomer = await Customer.create(customerData);
    res.json(newCustomer);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update customer
const updateCustomer = async (req, res) => {
  try {
    const customerData = {
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email || '',
      address: req.body.address || ''
    };
    
    const updatedCustomer = await Customer.update(req.params.id, customerData);
    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete customer
const deleteCustomer = async (req, res) => {
  try {
    const invoiceCount = await Customer.countInvoicesByCustomer(req.params.id);
    if (invoiceCount > 0) {
      return res.status(400).json({ 
        error: `Không thể xóa khách hàng. Có ${invoiceCount} hóa đơn liên quan` 
      });
    }
    
    const result = await Customer.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
};
