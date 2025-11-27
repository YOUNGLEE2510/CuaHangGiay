const { query } = require('../config/database');

class Supplier {
  static async findAll() {
    const sql = 'SELECT * FROM suppliers ORDER BY created_at DESC';
    return await query(sql);
  }

  static async findById(id) {
    const sql = 'SELECT * FROM suppliers WHERE supplier_id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findByName(name) {
    const sql = 'SELECT * FROM suppliers WHERE name = ?';
    const results = await query(sql, [name]);
    return results[0] || null;
  }

  static async create(data) {
    const sql = `INSERT INTO suppliers (name, phone, email, address) 
                 VALUES (?, ?, ?, ?)`;
    const result = await query(sql, [
      data.name,
      data.phone || '',
      data.email || '',
      data.address || ''
    ]);
    return await this.findById(result.insertId);
  }

  static async update(id, data) {
    const sql = `UPDATE suppliers SET name = ?, phone = ?, email = ?, address = ? 
                 WHERE supplier_id = ?`;
    await query(sql, [
      data.name,
      data.phone || '',
      data.email || '',
      data.address || '',
      id
    ]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM suppliers WHERE supplier_id = ?';
    await query(sql, [id]);
    return { message: 'Nhà cung cấp đã được xóa' };
  }

  static async countImportReceiptsBySupplier(supplierId) {
    const sql = 'SELECT COUNT(*) as count FROM import_receipts WHERE supplier_id = ?';
    const results = await query(sql, [supplierId]);
    return results[0].count;
  }
}

module.exports = Supplier;
