const Category = require('../models/Category');

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get category by ID
const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (category) {
      res.json(category);
    } else {
      res.status(404).json({ error: 'Danh mục không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create category
const createCategory = async (req, res) => {
  try {
    const categoryData = {
      name: req.body.name,
      description: req.body.description || ''
    };
    
    const newCategory = await Category.create(categoryData);
    res.json(newCategory);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update category
const updateCategory = async (req, res) => {
  try {
    const categoryData = {
      name: req.body.name,
      description: req.body.description || ''
    };
    
    const updatedCategory = await Category.update(req.params.id, categoryData);
    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete category
const deleteCategory = async (req, res) => {
  try {
    const productCount = await Category.countProductsInCategory(req.params.id);
    if (productCount > 0) {
      return res.status(400).json({ 
        error: `Không thể xóa danh mục. Có ${productCount} sản phẩm đang sử dụng danh mục này` 
      });
    }
    
    const result = await Category.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};
