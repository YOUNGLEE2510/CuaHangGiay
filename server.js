require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes'); // Keep for backward compatibility
const customerRoutes = require('./routes/customerRoutes');
const statsRoutes = require('./routes/statsRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const importReceiptRoutes = require('./routes/importReceiptRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const invoiceRoutes = require('./routes/invoiceRoutes');
const stockHistoryRoutes = require('./routes/stockHistoryRoutes');

// Import database
const { testConnection } = require('./config/database');
const { initializeData } = require('./config/initData');

const app = express();
const PORT = process.env.PORT || 3000;

// Test database connection
testConnection();

// Middleware
app.use(cors());
app.use(bodyParser.json());
const { authenticateToken, authorize } = require('./middleware/auth');

// Protect frontend .html pages: require authentication for any .html
// except a small allowlist (login, register, index).
const publicHtml = new Set(['/', '/index.html', '/login.html', '/register.html', '/test-auth.html']);

app.use((req, res, next) => {
  try {
    const reqPath = req.path;

    // Skip non-html requests and public pages
    if (publicHtml.has(reqPath) || !reqPath.endsWith('.html')) return next();

    // Heuristic to detect required role from filename
    const p = reqPath.toLowerCase();
    let requiredRole = null;
    if (p.includes('admin')) requiredRole = 'admin';
    else if (p.includes('sales') || p.includes('sale')) requiredRole = 'sale';
    else if (p.includes('warehouse')) requiredRole = 'warehouse';
    else if (p.includes('customer')) requiredRole = 'customer';

    // Authenticate then authorize (if role required)
    return authenticateToken(req, res, () => {
      if (requiredRole) {
        const authz = authorize(requiredRole);
        return authz(req, res, next);
      }
      return next();
    });
  } catch (err) {
    console.error('Frontend auth middleware error:', err);
    return res.status(500).send('Middleware error');
  }
});

app.use(express.static('public'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes); // Keep for backward compatibility
app.use('/api/customers', customerRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/import-receipts', importReceiptRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/stock-history', stockHistoryRoutes);

// Serve admin UI (protected)
app.get('/admin', authenticateToken, authorize('admin'), (req, res) => {
  const adminPath = path.join(__dirname, 'public', 'admin.html');
  if (require('fs').existsSync(adminPath)) return res.sendFile(adminPath);
  res.status(404).send('Admin UI not found');
});

// Serve frontend (login by default)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Lỗi server: ' + err.message });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Không tìm thấy endpoint' });
});

app.listen(PORT, async () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📊 Đang kết nối với MySQL...`);
  const connected = await testConnection();
  if (connected) {
    console.log(`🔧 Đang khởi tạo dữ liệu...`);
    await initializeData();
  }
});