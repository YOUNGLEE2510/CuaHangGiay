const StockHistory = require('../models/StockHistory');

// Get all stock history
const getAllStockHistory = async (req, res) => {
  try {
    const variantId = req.query.variantId || null;
    const history = await StockHistory.findAll(variantId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get stock history by variant ID
const getStockHistoryByVariantId = async (req, res) => {
  try {
    const history = await StockHistory.findByVariantId(req.params.variantId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllStockHistory,
  getStockHistoryByVariantId
};
