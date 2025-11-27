const { query } = require('../config/database');

class ImportReceiptDetail {
  static async findByReceiptId(receiptId) {
    const sql = `SELECT ird.*, pv.variant_sku, pv.size, pv.color, 
                        p.name as product_name, p.brand as product_brand
                 FROM import_receipt_details ird
                 LEFT JOIN product_variants pv ON ird.variant_id = pv.variant_id
                 LEFT JOIN products p ON pv.product_id = p.product_id
                 WHERE ird.receipt_id = ?`;
    return await query(sql, [receiptId]);
  }

  static async create(data, receiptId, connection = null) {
    const sql = `INSERT INTO import_receipt_details (receipt_id, variant_id, quantity, import_price) 
                 VALUES (?, ?, ?, ?)`;
    
    if (connection) {
      await connection.execute(sql, [receiptId, data.variantId, data.quantity, data.importPrice]);
    } else {
      await query(sql, [receiptId, data.variantId, data.quantity, data.importPrice]);
    }
  }
}

module.exports = ImportReceiptDetail;
