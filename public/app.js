// API Base URL
const API_BASE = 'http://localhost:3000/api';

// Helper function for API calls (now uses authentication)
async function apiCall(endpoint, method = 'GET', data = null) {
    // Get token from localStorage
    const token = localStorage.getItem('token');
    
    // Public endpoints that don't require authentication
    const publicEndpoints = ['/auth/login', '/auth/register'];
    const isPublic = publicEndpoints.some(ep => endpoint.includes(ep));
    
    // Public GET endpoints (products, categories can be viewed without auth)
    const publicGetEndpoints = ['/products', '/categories'];
    const isPublicGet = method === 'GET' && publicGetEndpoints.some(ep => endpoint.includes(ep));
    
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
    };
    
    // Always add token if available (except for public auth endpoints)
    // This ensures all protected endpoints get the token
    if (token && !isPublic) {
        options.headers['Authorization'] = `Bearer ${token}`;
        console.log('🔑 Sending token in request to:', endpoint);
    } else if (!token && !isPublic && !isPublicGet) {
        console.warn('⚠️ No token available for protected endpoint:', endpoint);
    }
    
    // For protected endpoints, token is required
    // If no token and endpoint requires auth, we'll let server return 401
    // and handle it in the error handler below
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        
        // Handle authentication errors
        if (response.status === 401 || response.status === 403) {
            // If we have a token but got 401, token might be expired
            if (token) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                // Only redirect if not already on login page
                const currentPath = window.location.pathname;
                if (!currentPath.includes('login.html') && !currentPath.includes('register.html')) {
                    window.location.href = 'login.html';
                    return null;
                }
            }
            const errorData = await response.json().catch(() => ({ error: 'Không có quyền truy cập' }));
            throw new Error(errorData.error || 'Không có quyền truy cập. Vui lòng đăng nhập lại.');
        }
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: `HTTP error! status: ${response.status}` }));
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        // Don't show alert for auth errors (already redirected)
        if (error.message && !error.message.includes('Không có quyền') && !error.message.includes('đăng nhập')) {
            alert('Có lỗi xảy ra: ' + error.message);
        }
        throw error;
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}
