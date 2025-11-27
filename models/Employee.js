const { query } = require('../config/database');

class Employee {
  static async findAll() {
    const sql = 'SELECT * FROM employees ORDER BY created_at DESC';
    return await query(sql);
  }

  static async findById(id) {
    const sql = 'SELECT * FROM employees WHERE employee_id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findByEmpCode(empCode) {
    const sql = 'SELECT * FROM employees WHERE emp_code = ?';
    const results = await query(sql, [empCode]);
    return results[0] || null;
  }

  static async create(data) {
    const sql = `INSERT INTO employees (emp_code, name, phone, email, address, role) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [
      data.empCode,
      data.name,
      data.phone || '',
      data.email || '',
      data.address || '',
      data.role || 'staff'
    ]);
    return await this.findById(result.insertId);
  }

  static async update(id, data) {
    const sql = `UPDATE employees SET emp_code = ?, name = ?, phone = ?, email = ?, 
                 address = ?, role = ? 
                 WHERE employee_id = ?`;
    await query(sql, [
      data.empCode,
      data.name,
      data.phone || '',
      data.email || '',
      data.address || '',
      data.role || 'staff',
      id
    ]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM employees WHERE employee_id = ?';
    await query(sql, [id]);
    return { message: 'Nhân viên đã được xóa' };
  }

  static async countInvoicesByEmployee(employeeId) {
    const sql = 'SELECT COUNT(*) as count FROM invoices WHERE employee_id = ?';
    const results = await query(sql, [employeeId]);
    return results[0].count;
  }

  static async countImportReceiptsByEmployee(employeeId) {
    const sql = 'SELECT COUNT(*) as count FROM import_receipts WHERE employee_id = ?';
    const results = await query(sql, [employeeId]);
    return results[0].count;
  }
}

module.exports = Employee;
