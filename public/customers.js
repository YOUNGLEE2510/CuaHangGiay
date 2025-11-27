let customers = [];
let allCustomers = [];

// Load customers
async function loadCustomers() {
    try {
        allCustomers = await apiCall('/customers');
        customers = [...allCustomers];
        displayCustomers();
    } catch (error) {
        console.error('Error loading customers:', error);
        document.getElementById('customersTableBody').innerHTML = 
            '<tr><td colspan="7">Lỗi khi tải dữ liệu</td></tr>';
    }
}

// Display customers in table
function displayCustomers() {
    const tbody = document.getElementById('customersTableBody');
    
    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7">Chưa có khách hàng nào</td></tr>';
        return;
    }
    
    tbody.innerHTML = customers.map(customer => `
        <tr>
            <td>${customer.id.substring(0, 8)}</td>
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
            <td>${customer.email || '-'}</td>
            <td>${customer.address || '-'}</td>
            <td>${formatDate(customer.createdAt)}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editCustomer('${customer.id}')">Sửa</button>
                <button class="btn btn-sm btn-danger" onclick="deleteCustomer('${customer.id}')">Xóa</button>
            </td>
        </tr>
    `).join('');
}

// Filter customers
function filterCustomers() {
    const searchTerm = document.getElementById('searchCustomers').value.toLowerCase();
    
    customers = allCustomers.filter(customer => {
        return customer.name.toLowerCase().includes(searchTerm) ||
               customer.phone.toLowerCase().includes(searchTerm) ||
               (customer.email && customer.email.toLowerCase().includes(searchTerm));
    });
    
    displayCustomers();
}

// Open customer modal
function openCustomerModal(customerId = null) {
    const modal = document.getElementById('customerModal');
    const form = document.getElementById('customerForm');
    const title = document.getElementById('modalTitle');
    
    form.reset();
    document.getElementById('customerId').value = '';
    
    if (customerId) {
        const customer = allCustomers.find(c => c.id === customerId);
        if (customer) {
            title.textContent = 'Sửa Khách Hàng';
            document.getElementById('customerId').value = customer.id;
            document.getElementById('customerName').value = customer.name;
            document.getElementById('customerPhone').value = customer.phone;
            document.getElementById('customerEmail').value = customer.email || '';
            document.getElementById('customerAddress').value = customer.address || '';
        }
    } else {
        title.textContent = 'Thêm Khách Hàng Mới';
    }
    
    modal.style.display = 'block';
}

// Close customer modal
function closeCustomerModal() {
    document.getElementById('customerModal').style.display = 'none';
    document.getElementById('customerForm').reset();
}

// Edit customer
function editCustomer(customerId) {
    openCustomerModal(customerId);
}

// Save customer
async function saveCustomer(event) {
    event.preventDefault();
    
    const customerId = document.getElementById('customerId').value;
    const customerData = {
        name: document.getElementById('customerName').value,
        phone: document.getElementById('customerPhone').value,
        email: document.getElementById('customerEmail').value,
        address: document.getElementById('customerAddress').value
    };
    
    try {
        if (customerId) {
            await apiCall(`/customers/${customerId}`, 'PUT', customerData);
            alert('Khách hàng đã được cập nhật!');
        } else {
            await apiCall('/customers', 'POST', customerData);
            alert('Khách hàng đã được thêm!');
        }
        
        closeCustomerModal();
        loadCustomers();
    } catch (error) {
        console.error('Error saving customer:', error);
    }
}

// Delete customer
async function deleteCustomer(customerId) {
    if (!confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
        return;
    }
    
    try {
        await apiCall(`/customers/${customerId}`, 'DELETE');
        alert('Khách hàng đã được xóa!');
        loadCustomers();
    } catch (error) {
        console.error('Error deleting customer:', error);
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('customerModal');
    if (event.target === modal) {
        closeCustomerModal();
    }
}

// Load customers on page load
if (document.getElementById('customersTable')) {
    loadCustomers();
}

