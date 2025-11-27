const { query } = require('../config/database');

class Category {
  static async findAll() {
    const sql = 'SELECT * FROM categories ORDER BY created_at DESC';
    return await query(sql);
  }

  static async findById(id) {
    const sql = 'SELECT * FROM categories WHERE category_id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findByName(name) {
    const sql = 'SELECT * FROM categories WHERE name = ?';
    const results = await query(sql, [name]);
    return results[0] || null;
  }

  static async create(data) {
    const sql = `INSERT INTO categories (name, description) 
                 VALUES (?, ?)`;
    const result = await query(sql, [data.name, data.description || '']);
    return await this.findById(result.insertId);
  }

  static async update(id, data) {
    const sql = `UPDATE categories SET name = ?, description = ? 
                 WHERE category_id = ?`;
    await query(sql, [data.name, data.description || '', id]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM categories WHERE category_id = ?';
    await query(sql, [id]);
    return { message: 'Danh mục đã được xóa' };
  }

  static async countProductsInCategory(categoryId) {
    const sql = 'SELECT COUNT(*) as count FROM products WHERE category_id = ?';
    const results = await query(sql, [categoryId]);
    return results[0].count;
  }
}

module.exports = Category;
