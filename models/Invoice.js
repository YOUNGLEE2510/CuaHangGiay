const { query, transaction } = require('../config/database');
const InvoiceDetail = require('./InvoiceDetail');
const ProductVariant = require('./ProductVariant');
const StockHistory = require('./StockHistory');

class Invoice {
  static async findAll(userRole = null, userId = null) {
    let sql = `SELECT i.*, c.name as customer_name, c.phone as customer_phone, 
                      e.emp_code, e.name as employee_name
               FROM invoices i
               LEFT JOIN customers c ON i.customer_id = c.customer_id
               LEFT JOIN employees e ON i.employee_id = e.employee_id
               ORDER BY i.sale_date DESC`;
    
    const invoices = await query(sql);
    for (let invoice of invoices) {
      invoice.details = await InvoiceDetail.findByInvoiceId(invoice.invoice_id);
    }
    return invoices;
  }

  static async findById(id) {
    const sql = `SELECT i.*, c.name as customer_name, c.phone as customer_phone,
                        e.emp_code, e.name as employee_name
                 FROM invoices i
                 LEFT JOIN customers c ON i.customer_id = c.customer_id
                 LEFT JOIN employees e ON i.employee_id = e.employee_id
                 WHERE i.invoice_id = ?`;
    const results = await query(sql, [id]);
    if (results.length === 0) return null;
    
    const invoice = results[0];
    invoice.details = await InvoiceDetail.findByInvoiceId(id);
    return invoice;
  }

  static async create(data) {
    return await transaction(async (connection) => {
      const invoiceCode = data.invoiceCode || `HD-${Date.now()}`;
      
      // Calculate total amount and validate variant stocks
      let totalAmount = 0;
      for (const detail of data.details) {
        const variant = await ProductVariant.findById(detail.variantId);
        if (!variant) {
          throw new Error(`Biến thể sản phẩm ${detail.variantId} không tồn tại`);
        }
        if ((variant.stock || 0) < (detail.quantity || 0)) {
          throw new Error(`Biến thể ${variant.variant_sku} không đủ số lượng. Còn lại: ${variant.stock}`);
        }
        totalAmount += (detail.quantity || 0) * (detail.unitPrice || variant.price);
      }
      
      // Create invoice
      const sql = `INSERT INTO invoices (invoice_code, customer_id, employee_id, sale_date, total_amount, payment_method, note) 
                   VALUES (?, ?, ?, ?, ?, ?, ?)`;
      const [result] = await connection.execute(sql, [
        invoiceCode,
        data.customerId || null,
        data.employeeId,
        data.saleDate || new Date(),
        totalAmount,
        data.paymentMethod || 'cash',
        data.note || ''
      ]);
      
      const invoiceId = result.insertId;
      
      // Create details and update stock
      for (const detail of data.details) {
        // Get variant (already validated above, but need current stock)
        const variant = await ProductVariant.findById(detail.variantId);
        const oldStock = variant.stock || 0;
        const newStock = oldStock - (detail.quantity || 0);
        
        // Create detail
        await InvoiceDetail.create(detail, invoiceId, connection);
        
        // Update variant stock
        await ProductVariant.updateStock(detail.variantId, newStock, connection);
        
        // Create stock history
        await StockHistory.create({
          variantId: detail.variantId,
          changeType: 'sale',
          quantity: detail.quantity,
          beforeStock: oldStock,
          afterStock: newStock,
          referenceCode: invoiceCode,
          note: `Bán hàng - Hóa đơn ${invoiceCode}`
        }, connection);
      }
      
      return await this.findById(invoiceId);
    });
  }

  static async update(id, data) {
    const sql = `UPDATE invoices SET payment_method = ?, note = ? 
                 WHERE invoice_id = ?`;
    await query(sql, [
      data.paymentMethod || 'cash',
      data.note || '',
      id
    ]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM invoices WHERE invoice_id = ?';
    await query(sql, [id]);
    return { message: 'Hóa đơn đã được xóa' };
  }
}

module.exports = Invoice;
