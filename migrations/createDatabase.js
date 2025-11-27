const mysql = require('mysql2/promise');
require('dotenv').config();

const createDatabase = async () => {
  const config = {
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "ldda25102004"
  };

  try {
    const connection = await mysql.createConnection(config);
    const dbName = process.env.DB_NAME || "shoe_store_db";
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ Database '${dbName}' đã được tạo hoặc đã tồn tại`);
    
    await connection.end();
    return true;
  } catch (error) {
    console.error('❌ Lỗi tạo database:', error.message);
    return false;
  }
};

module.exports = { createDatabase };

if (require.main === module) {
  createDatabase().then(() => process.exit(0));
}
