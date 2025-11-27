const Product = require('../models/Product');
const ProductVariant = require('../models/ProductVariant');
const Category = require('../models/Category');

// Get all products (with variants)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    
    // Get variants for each product
    for (let product of products) {
      product.variants = await ProductVariant.findByProductId(product.product_id);
    }
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get product by ID (with variants)
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      product.variants = await ProductVariant.findByProductId(product.product_id);
      res.json(product);
    } else {
      res.status(404).json({ error: 'Sản phẩm không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create product
const createProduct = async (req, res) => {
  try {
    // Validate categoryId if provided
    if (req.body.categoryId) {
      const category = await Category.findById(req.body.categoryId);
      if (!category) {
        return res.status(400).json({ error: 'Danh mục không tồn tại' });
      }
    }
    
    const productData = {
      categoryId: req.body.categoryId || null,
      sku: req.body.sku,
      name: req.body.name,
      brand: req.body.brand || '',
      description: req.body.description || '',
      basePrice: req.body.basePrice || 0
    };
    
    const newProduct = await Product.create(productData);
    res.json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    // Validate categoryId if provided
    if (req.body.categoryId) {
      const category = await Category.findById(req.body.categoryId);
      if (!category) {
        return res.status(400).json({ error: 'Danh mục không tồn tại' });
      }
    }
    
    const productData = {
      categoryId: req.body.categoryId || null,
      sku: req.body.sku,
      name: req.body.name,
      brand: req.body.brand || '',
      description: req.body.description || '',
      basePrice: req.body.basePrice || 0
    };
    
    const updatedProduct = await Product.update(req.params.id, productData);
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const result = await Product.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// ========== Product Variant Controllers ==========

// Get all variants
const getAllVariants = async (req, res) => {
  try {
    const productId = req.query.productId;
    const variants = await ProductVariant.findAll(productId);
    res.json(variants);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Get variant by ID
const getVariantById = async (req, res) => {
  try {
    const variant = await ProductVariant.findById(req.params.id);
    if (variant) {
      res.json(variant);
    } else {
      res.status(404).json({ error: 'Biến thể sản phẩm không tồn tại' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Create variant
const createVariant = async (req, res) => {
  try {
    // Validate productId
    const product = await Product.findById(req.body.productId);
    if (!product) {
      return res.status(400).json({ error: 'Sản phẩm không tồn tại' });
    }
    
    const variantData = {
      productId: req.body.productId,
      variantSku: req.body.variantSku,
      size: req.body.size || '',
      color: req.body.color || '',
      price: req.body.price || product.base_price || 0,
      stock: req.body.stock || 0,
      imageUrl: req.body.imageUrl || ''
    };
    
    const newVariant = await ProductVariant.create(variantData);
    res.json(newVariant);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Update variant
const updateVariant = async (req, res) => {
  try {
    const variantData = {
      productId: req.body.productId,
      variantSku: req.body.variantSku,
      size: req.body.size || '',
      color: req.body.color || '',
      price: req.body.price || 0,
      stock: req.body.stock !== undefined ? req.body.stock : 0,
      imageUrl: req.body.imageUrl || ''
    };
    
    const updatedVariant = await ProductVariant.update(req.params.id, variantData);
    res.json(updatedVariant);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

// Delete variant
const deleteVariant = async (req, res) => {
  try {
    const result = await ProductVariant.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi server: ' + error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllVariants,
  getVariantById,
  createVariant,
  updateVariant,
  deleteVariant
};
