const { query, transaction } = require('../config/database');
const ImportReceiptDetail = require('./ImportReceiptDetail');
const ProductVariant = require('./ProductVariant');
const StockHistory = require('./StockHistory');

class ImportReceipt {
  static async findAll() {
    const sql = `SELECT ir.*, s.name as supplier_name, s.phone as supplier_phone,
                        e.name as employee_name, e.emp_code
                 FROM import_receipts ir
                 LEFT JOIN suppliers s ON ir.supplier_id = s.supplier_id
                 LEFT JOIN employees e ON ir.employee_id = e.employee_id
                 ORDER BY ir.import_date DESC`;
    const receipts = await query(sql);
    
    // Get details for each receipt
    for (let receipt of receipts) {
      receipt.details = await ImportReceiptDetail.findByReceiptId(receipt.receipt_id);
    }
    
    return receipts;
  }

  static async findById(id) {
    const sql = `SELECT ir.*, s.name as supplier_name, s.phone as supplier_phone,
                        e.name as employee_name, e.emp_code
                 FROM import_receipts ir
                 LEFT JOIN suppliers s ON ir.supplier_id = s.supplier_id
                 LEFT JOIN employees e ON ir.employee_id = e.employee_id
                 WHERE ir.receipt_id = ?`;
    const results = await query(sql, [id]);
    if (results.length === 0) return null;
    
    const receipt = results[0];
    receipt.details = await ImportReceiptDetail.findByReceiptId(id);
    return receipt;
  }

  static async create(data) {
    return await transaction(async (connection) => {
      const receiptCode = data.receiptCode || `PN-${Date.now()}`;
      
      // Calculate total amount
      let totalAmount = 0;
      for (const detail of data.details) {
        totalAmount += (detail.quantity || 0) * (detail.importPrice || 0);
      }
      
      // Create receipt
      const sql = `INSERT INTO import_receipts (receipt_code, supplier_id, employee_id, import_date, total_amount, note) 
                   VALUES (?, ?, ?, ?, ?, ?)`;
      const [result] = await connection.execute(sql, [
        receiptCode,
        data.supplierId,
        data.employeeId,
        data.importDate || new Date(),
        totalAmount,
        data.note || ''
      ]);
      
      const receiptId = result.insertId;
      
      // Create details and update stock
      for (const detail of data.details) {
        // Get variant first
        const variant = await ProductVariant.findById(detail.variantId);
        if (!variant) {
          throw new Error(`Biến thể sản phẩm ${detail.variantId} không tồn tại`);
        }
        
        // Create detail
        await ImportReceiptDetail.create(detail, receiptId, connection);
        
        // Update variant stock
        const oldStock = variant.stock || 0;
        const newStock = oldStock + (detail.quantity || 0);
        await ProductVariant.updateStock(detail.variantId, newStock, connection);
        
        // Create stock history
        await StockHistory.create({
          variantId: detail.variantId,
          changeType: 'import',
          quantity: detail.quantity,
          beforeStock: oldStock,
          afterStock: newStock,
          referenceCode: receiptCode,
          note: `Nhập hàng - Phiếu nhập ${receiptCode}`
        }, connection);
      }
      
      return await this.findById(receiptId);
    });
  }

  static async update(id, data) {
    const sql = `UPDATE import_receipts SET note = ? 
                 WHERE receipt_id = ?`;
    await query(sql, [data.note || '', id]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM import_receipts WHERE receipt_id = ?';
    await query(sql, [id]);
    return { message: 'Phiếu nhập đã được xóa' };
  }
}

module.exports = ImportReceipt;
