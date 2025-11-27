const { query } = require('../config/database');

class ProductVariant {
  static async findAll(productId = null) {
    let sql = `SELECT pv.*, p.name as product_name, p.sku as product_sku, 
                      p.brand, c.name as category_name
               FROM product_variants pv
               LEFT JOIN products p ON pv.product_id = p.product_id
               LEFT JOIN categories c ON p.category_id = c.category_id`;
    
    if (productId) {
      sql += ' WHERE pv.product_id = ?';
      return await query(sql, [productId]);
    }
    
    sql += ' ORDER BY pv.created_at DESC';
    return await query(sql);
  }

  static async findById(id) {
    const sql = `SELECT pv.*, p.name as product_name, p.sku as product_sku, 
                        p.brand, c.name as category_name
                 FROM product_variants pv
                 LEFT JOIN products p ON pv.product_id = p.product_id
                 LEFT JOIN categories c ON p.category_id = c.category_id
                 WHERE pv.variant_id = ?`;
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findByVariantSku(variantSku) {
    const sql = 'SELECT * FROM product_variants WHERE variant_sku = ?';
    const results = await query(sql, [variantSku]);
    return results[0] || null;
  }

  static async findByProductId(productId) {
    const sql = 'SELECT * FROM product_variants WHERE product_id = ? ORDER BY size, color';
    return await query(sql, [productId]);
  }

  static async create(data) {
    const sql = `INSERT INTO product_variants (product_id, variant_sku, size, color, price, stock, image_url) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [
      data.productId,
      data.variantSku,
      data.size || '',
      data.color || '',
      data.price || 0,
      data.stock || 0,
      data.imageUrl || ''
    ]);
    return await this.findById(result.insertId);
  }

  static async update(id, data) {
    const sql = `UPDATE product_variants SET product_id = ?, variant_sku = ?, size = ?, 
                 color = ?, price = ?, stock = ?, image_url = ? 
                 WHERE variant_id = ?`;
    await query(sql, [
      data.productId,
      data.variantSku,
      data.size || '',
      data.color || '',
      data.price || 0,
      data.stock !== undefined ? data.stock : 0,
      data.imageUrl || '',
      id
    ]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM product_variants WHERE variant_id = ?';
    await query(sql, [id]);
    return { message: 'Biến thể sản phẩm đã được xóa' };
  }

  static async updateStock(id, stock, connection = null) {
    const sql = 'UPDATE product_variants SET stock = ? WHERE variant_id = ?';
    if (connection) {
      await connection.execute(sql, [stock, id]);
    } else {
      await query(sql, [stock, id]);
    }
    return { id, stock };
  }

  static async getTotalStockByProduct(productId) {
    const sql = 'SELECT SUM(stock) as total_stock FROM product_variants WHERE product_id = ?';
    const results = await query(sql, [productId]);
    return results[0].total_stock || 0;
  }
}

module.exports = ProductVariant;


