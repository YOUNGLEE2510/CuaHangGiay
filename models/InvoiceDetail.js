const { query } = require('../config/database');

class InvoiceDetail {
  static async findByInvoiceId(invoiceId) {
    const sql = `SELECT id.*, pv.variant_sku, pv.size, pv.color,
                        p.name as product_name, p.brand as product_brand, pv.image_url
                 FROM invoice_details id
                 LEFT JOIN product_variants pv ON id.variant_id = pv.variant_id
                 LEFT JOIN products p ON pv.product_id = p.product_id
                 WHERE id.invoice_id = ?`;
    return await query(sql, [invoiceId]);
  }

  static async create(data, invoiceId, connection = null) {
    const sql = `INSERT INTO invoice_details (invoice_id, variant_id, quantity, unit_price) 
                 VALUES (?, ?, ?, ?)`;
    
    if (connection) {
      await connection.execute(sql, [invoiceId, data.variantId, data.quantity, data.unitPrice]);
    } else {
      await query(sql, [invoiceId, data.variantId, data.quantity, data.unitPrice]);
    }
  }
}

module.exports = InvoiceDetail;
