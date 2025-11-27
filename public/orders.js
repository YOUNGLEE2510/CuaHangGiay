let orders = [];
let allOrders = [];
let products = [];
let customers = [];

// Load orders
async function loadOrders() {
    try {
        allOrders = await apiCall('/orders');
        orders = [...allOrders];
        products = await apiCall('/products');
        customers = await apiCall('/customers');
        displayOrders();
        populateCustomerSelect();
    } catch (error) {
        console.error('Error loading orders:', error);
        document.getElementById('ordersTableBody').innerHTML = 
            '<tr><td colspan="8">Lỗi khi tải dữ liệu</td></tr>';
    }
}

// Display orders in table
function displayOrders() {
    const tbody = document.getElementById('ordersTableBody');
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8">Chưa có đơn hàng nào</td></tr>';
        return;
    }
    
    tbody.innerHTML = orders.map(order => {
        const customer = customers.find(c => c.id === order.customerId);
        const customerName = customer ? customer.name : 'N/A';
        const itemsCount = order.items ? order.items.length : 0;
        const itemsText = order.items ? order.items.map(item => {
            const product = products.find(p => p.id === item.productId);
            return product ? `${product.name} (x${item.quantity})` : 'N/A';
        }).join(', ') : 'N/A';
        
        return `
            <tr>
                <td>#${order.id.substring(0, 8)}</td>
                <td>${customerName}</td>
                <td>${itemsText}</td>
                <td>${formatCurrency(order.totalAmount || 0)}</td>
                <td><span class="status-badge status-${order.status}">${getStatusText(order.status)}</span></td>
                <td>${getPaymentMethodText(order.paymentMethod)}</td>
                <td>${formatDate(order.createdAt)}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editOrder('${order.id}')">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteOrder('${order.id}')">Xóa</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Filter orders
function filterOrders() {
    const searchTerm = document.getElementById('searchOrders').value.toLowerCase();
    const statusFilter = document.getElementById('filterStatus').value;
    
    orders = allOrders.filter(order => {
        const customer = customers.find(c => c.id === order.customerId);
        const matchesSearch = !searchTerm || 
                            order.id.toLowerCase().includes(searchTerm) ||
                            (customer && customer.name.toLowerCase().includes(searchTerm));
        const matchesStatus = !statusFilter || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    
    displayOrders();
}

// Populate customer select
function populateCustomerSelect() {
    const select = document.getElementById('orderCustomer');
    select.innerHTML = '<option value="">Chọn khách hàng...</option>' +
        customers.map(c => `<option value="${c.id}">${c.name} - ${c.phone}</option>`).join('');
}

// Open order modal
function openOrderModal(orderId = null) {
    const modal = document.getElementById('orderModal');
    const form = document.getElementById('orderForm');
    const title = document.getElementById('modalTitle');
    
    form.reset();
    document.getElementById('orderId').value = '';
    document.getElementById('orderItemsList').innerHTML = '';
    
    if (orderId) {
        const order = allOrders.find(o => o.id === orderId);
        if (order) {
            title.textContent = 'Sửa Đơn Hàng';
            document.getElementById('orderId').value = order.id;
            document.getElementById('orderCustomer').value = order.customerId;
            document.getElementById('orderTotal').value = order.totalAmount || 0;
            document.getElementById('orderStatus').value = order.status;
            document.getElementById('orderPayment').value = order.paymentMethod || 'cash';
            document.getElementById('orderNotes').value = order.notes || '';
            
            // Load order items
            if (order.items) {
                order.items.forEach(item => {
                    addOrderItem(item);
                });
            }
        }
    } else {
        title.textContent = 'Tạo Đơn Hàng Mới';
        addOrderItem();
    }
    
    modal.style.display = 'block';
}

// Close order modal
function closeOrderModal() {
    document.getElementById('orderModal').style.display = 'none';
    document.getElementById('orderForm').reset();
    document.getElementById('orderItemsList').innerHTML = '';
}

// Add order item
function addOrderItem(item = null) {
    const container = document.getElementById('orderItemsList');
    const itemId = item ? item.productId : '';
    const quantity = item ? item.quantity : 1;
    
    const itemDiv = document.createElement('div');
    itemDiv.className = 'order-item';
    itemDiv.innerHTML = `
        <select class="order-item-product" required onchange="calculateOrderTotal()">
            <option value="">Chọn sản phẩm...</option>
            ${products.map(p => `<option value="${p.id}" ${p.id === itemId ? 'selected' : ''} 
                data-price="${p.price}">${p.name} - ${formatCurrency(p.price)} VNĐ</option>`).join('')}
        </select>
        <input type="number" class="order-item-quantity" min="1" value="${quantity}" 
            required onchange="calculateOrderTotal()">
        <input type="text" class="order-item-total" readonly placeholder="0">
        <button type="button" onclick="this.parentElement.remove(); calculateOrderTotal();">Xóa</button>
    `;
    
    container.appendChild(itemDiv);
    
    if (item) {
        calculateItemTotal(itemDiv);
    }
}

// Calculate item total
function calculateItemTotal(itemDiv) {
    const select = itemDiv.querySelector('.order-item-product');
    const quantityInput = itemDiv.querySelector('.order-item-quantity');
    const totalInput = itemDiv.querySelector('.order-item-total');
    
    if (select.value) {
        const price = parseFloat(select.options[select.selectedIndex].dataset.price);
        const quantity = parseInt(quantityInput.value) || 1;
        const total = price * quantity;
        totalInput.value = formatCurrency(total);
    } else {
        totalInput.value = '';
    }
}

// Calculate order total
function calculateOrderTotal() {
    const items = document.querySelectorAll('.order-item');
    let total = 0;
    
    items.forEach(itemDiv => {
        calculateItemTotal(itemDiv);
        const totalInput = itemDiv.querySelector('.order-item-total');
        const totalText = totalInput.value.replace(/[^\d]/g, '');
        if (totalText) {
            total += parseFloat(totalText);
        }
    });
    
    document.getElementById('orderTotal').value = total;
}

// Load customer info
function loadCustomerInfo() {
    // Could load customer details if needed
}

// Save order
async function saveOrder(event) {
    event.preventDefault();
    
    const orderId = document.getElementById('orderId').value;
    const items = [];
    
    document.querySelectorAll('.order-item').forEach(itemDiv => {
        const productId = itemDiv.querySelector('.order-item-product').value;
        const quantity = parseInt(itemDiv.querySelector('.order-item-quantity').value);
        
        if (productId && quantity > 0) {
            items.push({ productId, quantity });
        }
    });
    
    if (items.length === 0) {
        alert('Vui lòng thêm ít nhất một sản phẩm!');
        return;
    }
    
    const orderData = {
        customerId: document.getElementById('orderCustomer').value,
        items: items,
        totalAmount: parseFloat(document.getElementById('orderTotal').value),
        status: document.getElementById('orderStatus').value,
        paymentMethod: document.getElementById('orderPayment').value,
        notes: document.getElementById('orderNotes').value
    };
    
    try {
        if (orderId) {
            await apiCall(`/orders/${orderId}`, 'PUT', orderData);
            alert('Đơn hàng đã được cập nhật!');
        } else {
            await apiCall('/orders', 'POST', orderData);
            alert('Đơn hàng đã được tạo!');
        }
        
        closeOrderModal();
        loadOrders();
    } catch (error) {
        console.error('Error saving order:', error);
    }
}

// Edit order
function editOrder(orderId) {
    openOrderModal(orderId);
}

// Delete order
async function deleteOrder(orderId) {
    if (!confirm('Bạn có chắc chắn muốn xóa đơn hàng này?')) {
        return;
    }
    
    try {
        await apiCall(`/orders/${orderId}`, 'DELETE');
        alert('Đơn hàng đã được xóa!');
        loadOrders();
    } catch (error) {
        console.error('Error deleting order:', error);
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

function getPaymentMethodText(method) {
    const methodMap = {
        'cash': 'Tiền mặt',
        'bank': 'Chuyển khoản',
        'card': 'Thẻ'
    };
    return methodMap[method] || method || '-';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('orderModal');
    if (event.target === modal) {
        closeOrderModal();
    }
}

// Load orders on page load
if (document.getElementById('ordersTable')) {
    loadOrders();
}

