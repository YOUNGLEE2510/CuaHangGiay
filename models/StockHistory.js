const { query } = require('../config/database');

class StockHistory {
  static async findAll(variantId = null) {
    let sql = `SELECT sh.*, pv.variant_sku, pv.size, pv.color,
                      p.name as product_name, p.brand as product_brand
               FROM stock_history sh
               LEFT JOIN product_variants pv ON sh.variant_id = pv.variant_id
               LEFT JOIN products p ON pv.product_id = p.product_id`;

    if (variantId) {
      sql += ' WHERE sh.variant_id = ?';
      return await query(sql, [variantId]);
    }

    sql += ' ORDER BY sh.change_date DESC';
    return await query(sql);
  }

  static async findByVariantId(variantId) {
    const sql = `SELECT sh.*, pv.variant_sku, pv.size, pv.color,
                        p.name as product_name, p.brand as product_brand
                 FROM stock_history sh
                 LEFT JOIN product_variants pv ON sh.variant_id = pv.variant_id
                 LEFT JOIN products p ON pv.product_id = p.product_id
                 WHERE sh.variant_id = ?
                 ORDER BY sh.change_date DESC`;
    return await query(sql, [variantId]);
  }

  static async create(data, connection = null) {
    const sql = `INSERT INTO stock_history (variant_id, change_type, quantity, before_stock, after_stock, reference_code, note, change_date) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
      data.variantId,
      data.changeType, // 'import', 'sale', 'adjust', 'shipment', 'return'
      data.quantity,
      data.beforeStock,
      data.afterStock,
      data.referenceCode || null,
      data.note || '',
      data.changeDate || new Date()
    ];

    if (connection) {
      await connection.execute(sql, params);
    } else {
      await query(sql, params);
    }
  }
}

module.exports = StockHistory;
