const Supplier = require('../models/Supplier');

// Get all suppliers
const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll();
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get supplier by ID
const getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (supplier) {
      res.json(supplier);
    } else {
      res.status(404).json({ error: 'Nhà cung cấp không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create supplier
const createSupplier = async (req, res) => {
  try {
    const supplierData = {
      name: req.body.name,
      phone: req.body.phone || '',
      email: req.body.email || '',
      address: req.body.address || ''
    };
    
    const newSupplier = await Supplier.create(supplierData);
    res.json(newSupplier);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update supplier
const updateSupplier = async (req, res) => {
  try {
    const supplierData = {
      name: req.body.name,
      phone: req.body.phone || '',
      email: req.body.email || '',
      address: req.body.address || ''
    };
    
    const updatedSupplier = await Supplier.update(req.params.id, supplierData);
    res.json(updatedSupplier);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete supplier
const deleteSupplier = async (req, res) => {
  try {
    const receiptCount = await Supplier.countImportReceiptsBySupplier(req.params.id);
    if (receiptCount > 0) {
      return res.status(400).json({ 
        error: `Không thể xóa nhà cung cấp. Có ${receiptCount} phiếu nhập đang sử dụng nhà cung cấp này` 
      });
    }
    
    const result = await Supplier.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier
};
