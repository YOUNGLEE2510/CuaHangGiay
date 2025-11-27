const { query } = require('../config/database');

class Product {
  static async findAll() {
    const sql = `SELECT p.*, c.name as category_name 
                 FROM products p 
                 LEFT JOIN categories c ON p.category_id = c.category_id 
                 ORDER BY p.created_at DESC`;
    return await query(sql);
  }

  static async findById(id) {
    const sql = `SELECT p.*, c.name as category_name 
                 FROM products p 
                 LEFT JOIN categories c ON p.category_id = c.category_id 
                 WHERE p.product_id = ?`;
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findBySku(sku) {
    const sql = 'SELECT * FROM products WHERE sku = ?';
    const results = await query(sql, [sku]);
    return results[0] || null;
  }

  static async create(data) {
    const sql = `INSERT INTO products (category_id, sku, name, brand, description, base_price) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [
      data.categoryId,
      data.sku,
      data.name,
      data.brand || '',
      data.description || '',
      data.basePrice || 0
    ]);
    return await this.findById(result.insertId);
  }

  static async update(id, data) {
    const sql = `UPDATE products SET category_id = ?, sku = ?, name = ?, brand = ?, 
                 description = ?, base_price = ? 
                 WHERE product_id = ?`;
    await query(sql, [
      data.categoryId,
      data.sku,
      data.name,
      data.brand || '',
      data.description || '',
      data.basePrice || 0,
      id
    ]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM products WHERE product_id = ?';
    await query(sql, [id]);
    return { message: 'Sản phẩm đã được xóa' };
  }
}

module.exports = Product;
