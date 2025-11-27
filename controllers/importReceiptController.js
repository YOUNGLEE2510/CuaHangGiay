const ImportReceipt = require('../models/ImportReceipt');

// Get all import receipts
const getAllImportReceipts = async (req, res) => {
  try {
    const receipts = await ImportReceipt.findAll();
    res.json(receipts);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get import receipt by ID
const getImportReceiptById = async (req, res) => {
  try {
    const receipt = await ImportReceipt.findById(req.params.id);
    if (receipt) {
      res.json(receipt);
    } else {
      res.status(404).json({ error: 'Phiếu nhập không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create import receipt
const createImportReceipt = async (req, res) => {
  try {
    const { supplierId, employeeId, details, note, importDate, receiptCode } = req.body;
    
    if (!supplierId || !employeeId || !details || details.length === 0) {
      return res.status(400).json({ error: 'Vui lòng chọn nhà cung cấp, nhân viên và thêm ít nhất một sản phẩm' });
    }
    
    // Format details - use variantId instead of productId
    const detailsFormatted = details.map(detail => ({
      variantId: detail.variantId,
      quantity: detail.quantity,
      importPrice: detail.importPrice
    }));
    
    const receiptData = {
      receiptCode: receiptCode || `PN-${Date.now()}`,
      supplierId,
      employeeId,
      details: detailsFormatted,
      note: note || '',
      importDate: importDate || new Date()
    };
    
    const newReceipt = await ImportReceipt.create(receiptData);
    res.json(newReceipt);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update import receipt
const updateImportReceipt = async (req, res) => {
  try {
    const receiptData = {
      note: req.body.note || ''
    };
    
    const updatedReceipt = await ImportReceipt.update(req.params.id, receiptData);
    res.json(updatedReceipt);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete import receipt
const deleteImportReceipt = async (req, res) => {
  try {
    const result = await ImportReceipt.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllImportReceipts,
  getImportReceiptById,
  createImportReceipt,
  updateImportReceipt,
  deleteImportReceipt
};
