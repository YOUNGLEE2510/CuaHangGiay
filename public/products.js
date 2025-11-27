let products = [];
let allProducts = [];

// Load products
async function loadProducts() {
    try {
        allProducts = await apiCall('/products');
        products = [...allProducts];
        displayProducts();
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('productsTableBody').innerHTML = 
            '<tr><td colspan="9">Lỗi khi tải dữ liệu</td></tr>';
    }
}

// Display products in table
function displayProducts() {
    const tbody = document.getElementById('productsTableBody');
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9">Chưa có sản phẩm nào</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id.substring(0, 8)}</td>
            <td>${product.name}</td>
            <td>${product.brand}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.size}</td>
            <td>${product.color}</td>
            <td>${product.quantity || 0}</td>
            <td>${product.category || '-'}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editProduct('${product.id}')">Sửa</button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct('${product.id}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

// Filter products
function filterProducts() {
    const searchTerm = document.getElementById('searchProducts').value.toLowerCase();
    const categoryFilter = document.getElementById('filterCategory').value;
    
    products = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.brand.toLowerCase().includes(searchTerm) ||
                            product.color.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
    
    displayProducts();
}

// Open product modal
function openProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('productForm');
    const title = document.getElementById('modalTitle');
    
    form.reset();
    document.getElementById('productId').value = '';
    
    if (productId) {
        const product = allProducts.find(p => p.id === productId);
        if (product) {
            title.textContent = 'Sửa Sản Phẩm';
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productBrand').value = product.brand;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productSize').value = product.size;
            document.getElementById('productColor').value = product.color;
            document.getElementById('productQuantity').value = product.quantity || 0;
            document.getElementById('productCategory').value = product.category || '';
            document.getElementById('productDescription').value = product.description || '';
            document.getElementById('productImage').value = product.image || '';
        }
    } else {
        title.textContent = 'Thêm Sản Phẩm Mới';
    }
    
    modal.style.display = 'block';
}

// Close product modal
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    document.getElementById('productForm').reset();
}

// Edit product
function editProduct(productId) {
    openProductModal(productId);
}

// Save product
async function saveProduct(event) {
    event.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const productData = {
        name: document.getElementById('productName').value,
        brand: document.getElementById('productBrand').value,
        price: parseFloat(document.getElementById('productPrice').value),
        size: document.getElementById('productSize').value,
        color: document.getElementById('productColor').value,
        quantity: parseInt(document.getElementById('productQuantity').value),
        category: document.getElementById('productCategory').value,
        description: document.getElementById('productDescription').value,
        image: document.getElementById('productImage').value
    };
    
    try {
        if (productId) {
            await apiCall(`/products/${productId}`, 'PUT', productData);
            alert('Sản phẩm đã được cập nhật!');
        } else {
            await apiCall('/products', 'POST', productData);
            alert('Sản phẩm đã được thêm!');
        }
        
        closeProductModal();
        loadProducts();
    } catch (error) {
        console.error('Error saving product:', error);
    }
}

// Delete product
async function deleteProduct(productId) {
    if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
        return;
    }
    
    try {
        await apiCall(`/products/${productId}`, 'DELETE');
        alert('Sản phẩm đã được xóa!');
        loadProducts();
    } catch (error) {
        console.error('Error deleting product:', error);
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeProductModal();
    }
}

// Load products on page load
if (document.getElementById('productsTable')) {
    loadProducts();
}

