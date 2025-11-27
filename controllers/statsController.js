const { query } = require('../config/database');

// Get dashboard statistics
const getStats = async (req, res) => {
  try {
    // Get counts
    const [productsCount] = await query('SELECT COUNT(*) as count FROM products');
    const [invoicesCount] = await query('SELECT COUNT(*) as count FROM invoices');
    const [customersCount] = await query('SELECT COUNT(*) as count FROM customers');
    const [categoriesCount] = await query('SELECT COUNT(*) as count FROM categories WHERE status = 1');
    const [suppliersCount] = await query('SELECT COUNT(*) as count FROM suppliers WHERE status = 1');
    const [employeesCount] = await query('SELECT COUNT(*) as count FROM employees WHERE status = 1');
    
    // Get revenue
    const [revenueResult] = await query('SELECT COALESCE(SUM(total_amount), 0) as total FROM invoices');
    
    // Get inventory
    const [inventoryResult] = await query('SELECT COALESCE(SUM(quantity), 0) as total FROM products');
    
    // Get pending invoices
    const [pendingInvoices] = await query("SELECT COUNT(*) as count FROM invoices WHERE status = 'pending'");
    
    // Get low stock products
    const [lowStock] = await query('SELECT COUNT(*) as count FROM products WHERE quantity > 0 AND quantity < 10');
    
    // Get out of stock products
    const [outOfStock] = await query('SELECT COUNT(*) as count FROM products WHERE quantity = 0');
    
    // Get total import value
    const [importValue] = await query('SELECT COALESCE(SUM(total_amount), 0) as total FROM import_receipts');
    
    res.json({
      totalProducts: productsCount.count,
      totalOrders: invoicesCount.count, // For backward compatibility
      totalInvoices: invoicesCount.count,
      totalCustomers: customersCount.count,
      totalCategories: categoriesCount.count,
      totalSuppliers: suppliersCount.count,
      totalEmployees: employeesCount.count,
      totalRevenue: parseFloat(revenueResult.total),
      totalInventory: parseInt(inventoryResult.total),
      pendingOrders: pendingInvoices.count,
      pendingInvoices: pendingInvoices.count,
      lowStockProducts: lowStock.count,
      outOfStockProducts: outOfStock.count,
      totalImportValue: parseFloat(importValue.total)
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getStats
};