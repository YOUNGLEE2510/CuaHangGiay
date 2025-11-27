// Load dashboard statistics
async function loadDashboard() {
    try {
        const stats = await apiCall('/stats');
        
        document.getElementById('totalProducts').textContent = stats.totalProducts;
        document.getElementById('totalOrders').textContent = stats.totalOrders;
        document.getElementById('totalCustomers').textContent = stats.totalCustomers;
        document.getElementById('totalRevenue').textContent = formatCurrency(stats.totalRevenue);
        document.getElementById('totalInventory').textContent = stats.totalInventory;
        document.getElementById('pendingOrders').textContent = stats.pendingOrders;
        
        // Load recent orders
        await loadRecentOrders();
        
        // Load top products
        await loadTopProducts();
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Load recent orders
async function loadRecentOrders() {
    try {
        const orders = await apiCall('/orders');
        const customers = await apiCall('/customers');
        const products = await apiCall('/products');
        
        // Sort by date, get last 5
        const recentOrders = orders
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);
        
        const ordersHtml = recentOrders.length > 0
            ? recentOrders.map(order => {
                const customer = customers.find(c => c.id === order.customerId);
                const customerName = customer ? customer.name : 'N/A';
                const itemsCount = order.items ? order.items.length : 0;
                
                return `
                    <div style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">
                        <strong>#${order.id.substring(0, 8)}</strong> - ${customerName} 
                        - ${itemsCount} sản phẩm - ${formatCurrency(order.totalAmount || 0)} VNĐ
                        <span class="status-badge status-${order.status}">${getStatusText(order.status)}</span>
                    </div>
                `;
            }).join('')
            : '<p>Chưa có đơn hàng nào</p>';
        
        document.getElementById('recentOrders').innerHTML = ordersHtml;
    } catch (error) {
        console.error('Error loading recent orders:', error);
        document.getElementById('recentOrders').innerHTML = '<p>Lỗi khi tải dữ liệu</p>';
    }
}

// Load top products
async function loadTopProducts() {
    try {
        const orders = await apiCall('/orders');
        const products = await apiCall('/products');
        
        // Count product sales
        const productSales = {};
        orders.forEach(order => {
            if (order.items) {
                order.items.forEach(item => {
                    if (!productSales[item.productId]) {
                        productSales[item.productId] = 0;
                    }
                    productSales[item.productId] += item.quantity;
                });
            }
        });
        
        // Get top 5 products
        const topProducts = Object.entries(productSales)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([productId, sales]) => {
                const product = products.find(p => p.id === productId);
                return { product, sales };
            })
            .filter(item => item.product);
        
        const productsHtml = topProducts.length > 0
            ? topProducts.map(({ product, sales }) => `
                <div style="padding: 0.5rem; border-bottom: 1px solid #e5e7eb;">
                    <strong>${product.name}</strong> - Đã bán: ${sales} - 
                    Còn lại: ${product.quantity || 0}
                </div>
            `).join('')
            : '<p>Chưa có sản phẩm bán chạy</p>';
        
        document.getElementById('topProducts').innerHTML = productsHtml;
    } catch (error) {
        console.error('Error loading top products:', error);
        document.getElementById('topProducts').innerHTML = '<p>Lỗi khi tải dữ liệu</p>';
    }
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'Chờ xử lý',
        'processing': 'Đang xử lý',
        'completed': 'Hoàn thành',
        'cancelled': 'Đã hủy'
    };
    return statusMap[status] || status;
}

// Load dashboard on page load
if (document.getElementById('totalProducts')) {
    loadDashboard();
    // Refresh every 30 seconds
    setInterval(loadDashboard, 30000);
}

