const Employee = require('../models/Employee');

// Get all employees
const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get employee by ID
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (employee) {
      res.json(employee);
    } else {
      res.status(404).json({ error: 'Nhân viên không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create employee
const createEmployee = async (req, res) => {
  try {
    const { empCode, name, phone, email, address, role } = req.body;
    
    if (!empCode || !name) {
      return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin (mã nhân viên, tên)' });
    }
    
    // Check if empCode already exists
    const existingEmployee = await Employee.findByEmpCode(empCode);
    if (existingEmployee) {
      return res.status(400).json({ error: 'Mã nhân viên đã tồn tại' });
    }
    
    const employeeData = {
      empCode,
      name,
      phone: phone || '',
      email: email || '',
      address: address || '',
      role: role || 'staff'
    };
    
    const newEmployee = await Employee.create(employeeData);
    res.json(newEmployee);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update employee
const updateEmployee = async (req, res) => {
  try {
    const employeeData = {
      empCode: req.body.empCode,
      name: req.body.name,
      phone: req.body.phone || '',
      email: req.body.email || '',
      address: req.body.address || '',
      role: req.body.role || 'staff'
    };
    
    const updatedEmployee = await Employee.update(req.params.id, employeeData);
    res.json(updatedEmployee);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete employee
const deleteEmployee = async (req, res) => {
  try {
    const invoiceCount = await Employee.countInvoicesByEmployee(req.params.id);
    const receiptCount = await Employee.countImportReceiptsByEmployee(req.params.id);
    
    if (invoiceCount > 0 || receiptCount > 0) {
      return res.status(400).json({ 
        error: `Không thể xóa nhân viên. Có ${invoiceCount} hóa đơn và ${receiptCount} phiếu nhập liên quan` 
      });
    }
    
    const result = await Employee.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
