const { query } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async findAll() {
    const sql = 'SELECT user_id, username, full_name, email, phone, role, status, created_at FROM users ORDER BY created_at DESC';
    return await query(sql);
  }

  static async findById(id) {
    const sql = 'SELECT user_id, username, full_name, email, phone, role, status, created_at FROM users WHERE user_id = ?';
    const results = await query(sql, [id]);
    return results[0] || null;
  }

  static async findByUsername(username) {
    const sql = 'SELECT * FROM users WHERE username = ?';
    const results = await query(sql, [username]);
    return results[0] || null;
  }

  static async findByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const results = await query(sql, [email]);
    return results[0] || null;
  }

  static async create(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const sql = `INSERT INTO users (username, password_hash, full_name, email, phone, role, status) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [
      data.username,
      hashedPassword,
      data.fullName,
      data.email || null,
      data.phone || null,
      data.role || 'customer',
      data.status !== undefined ? data.status : true
    ]);
    return await this.findById(result.insertId);
  }

  static async update(id, data) {
    const updateFields = [];
    const values = [];

    if (data.fullName) {
      updateFields.push('full_name = ?');
      values.push(data.fullName);
    }
    if (data.email !== undefined) {
      updateFields.push('email = ?');
      values.push(data.email);
    }
    if (data.phone !== undefined) {
      updateFields.push('phone = ?');
      values.push(data.phone);
    }
    if (data.role) {
      updateFields.push('role = ?');
      values.push(data.role);
    }
    if (data.status !== undefined) {
      updateFields.push('status = ?');
      values.push(data.status);
    }
    if (data.password) {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      updateFields.push('password_hash = ?');
      values.push(hashedPassword);
    }

    if (updateFields.length === 0) {
      return await this.findById(id);
    }

    values.push(id);
    const sql = `UPDATE users SET ${updateFields.join(', ')} WHERE user_id = ?`;
    await query(sql, values);
    return await this.findById(id);
  }

  static async updatePassword(id, hashedPassword) {
    const sql = 'UPDATE users SET password_hash = ? WHERE user_id = ?';
    await query(sql, [hashedPassword, id]);
    return await this.findById(id);
  }

  static async delete(id) {
    const sql = 'DELETE FROM users WHERE user_id = ?';
    await query(sql, [id]);
    return { message: 'Người dùng đã được xóa' };
  }

  // Helper method to map old role names to new ones
  static mapRole(role) {
    const roleMap = {
      'admin': 'admin',
      'sales_staff': 'sale',
      'warehouse_staff': 'warehouse',
      'warehouse': 'warehouse',
      'sale': 'sale',
      'customer': 'customer'
    };
    return roleMap[role] || role;
  }
}

module.exports = User;
