const { query } = require('../config/database');

class Customer {
  static async findAll() {
    const sql = 'SELECT * FROM customers ORDER BY created_at DESC';
    return await query(sql);
  }

  static async findById(id) {
    const sql = 'SELECT * FROM customers WHERE customer_id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findByPhone(phone) {
    const sql = 'SELECT * FROM customers WHERE phone = ?';
    const results = await query(sql, [phone]);
    return results[0] || null;
  }

  static async create(data, connection = null) {
    const sql = `INSERT INTO customers (name, phone, email, address) 
                 VALUES (?, ?, ?, ?)`;
    const params = [
      data.name,
      data.phone,
      data.email || '',
      data.address || ''
    ];
    
    if (connection) {
      const [result] = await connection.execute(sql, params);
      return await this.findById(result.insertId);
    } else {
      const result = await query(sql, params);
      return await this.findById(result.insertId);
    }
  }

  static async update(id, data) {
    const sql = `UPDATE customers SET name = ?, phone = ?, email = ?, address = ? 
                 WHERE customer_id = ?`;
    await query(sql, [
      data.name,
      data.phone,
      data.email || '',
      data.address || '',
      id
    ]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM customers WHERE customer_id = ?';
    await query(sql, [id]);
    return { message: 'Khách hàng đã được xóa' };
  }

  static async countInvoicesByCustomer(customerId) {
    const sql = 'SELECT COUNT(*) as count FROM invoices WHERE customer_id = ?';
    const results = await query(sql, [customerId]);
    return results[0].count;
  }
}

module.exports = Customer;
