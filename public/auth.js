// Authentication helper functions

const API_BASE = 'http://localhost:3000/api';

// Get token from localStorage
function getToken() {
    return localStorage.getItem('token');
}

// Get current user from localStorage
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Check if user is authenticated
function isAuthenticated() {
    return !!getToken();
}

// Check if user has specific role
function hasRole(...roles) {
    const user = getCurrentUser();
    return user && roles.includes(user.role);
}

// Logout
// Logout: call server to revoke token (best-effort), then clear local storage
async function logout() {
    const token = getToken();
    try {
        if (token) {
            await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            }).catch(()=>{});
        }
    } catch (e) {
        // ignore errors
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// Get authorization header
function getAuthHeaders() {
    const token = getToken();
    const headers = {
        'Content-Type': 'application/json'
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
}

// Make authenticated API call
async function authenticatedApiCall(endpoint, method = 'GET', data = null) {
    const token = getToken();
    
    const options = {
        method,
        headers: getAuthHeaders()
    };
    
    // If no token, still try the request (server will return 401)
    // This allows for better error handling
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        
        // If unauthorized, redirect to login
        if (response.status === 401 || response.status === 403) {
            const errorData = await response.json().catch(() => ({ error: 'Không có quyền truy cập' }));
            console.error('Auth error:', errorData);
            
            // Clear token and redirect if not already on login page
            if (token) {
                logout();
            } else {
                // No token at all, redirect to login
                const currentPath = window.location.pathname;
                if (!currentPath.includes('login.html') && !currentPath.includes('register.html')) {
                    window.location.href = 'login.html';
                    return null;
                }
            }
            
            throw new Error(errorData.error || 'Không có quyền truy cập. Vui lòng đăng nhập lại.');
        }
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: `HTTP error! status: ${response.status}` }));
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Check authentication on page load
function requireAuth(...allowedRoles) {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    
    const user = getCurrentUser();
    if (allowedRoles.length > 0) {
        // Support both old and new role names
        const userRole = user.role;
        const roleMap = {
            'sales_staff': 'sale',
            'warehouse_staff': 'warehouse',
            'sale': 'sale',
            'warehouse': 'warehouse',
            'admin': 'admin',
            'customer': 'customer'
        };
        const mappedUserRole = roleMap[userRole] || userRole;
        const mappedAllowedRoles = allowedRoles.map(r => roleMap[r] || r);
        
        // Check if user role matches any allowed role (both mapped and original)
        if (!mappedAllowedRoles.includes(mappedUserRole) && !allowedRoles.includes(userRole)) {
            alert('Bạn không có quyền truy cập trang này');
            window.location.href = getDashboardUrl(user.role);
            return false;
        }
    }
    
    return true;
}

// Get dashboard URL based on role
function getDashboardUrl(role) {
    // Support both old and new role names
    switch(role) {
        case 'admin':
            return 'admin-dashboard.html';
        case 'sales_staff':
        case 'sale':
            return 'sales-dashboard.html';
        case 'warehouse_staff':
        case 'warehouse':
            return 'warehouse-dashboard.html';
        case 'customer':
            return 'customer-dashboard.html';
        default:
            return 'login.html';
    }
}

// Update API call function to use authenticated calls
// This function will be used when auth.js is loaded
// If app.js is loaded after, it will override this, but app.js also sends token
async function apiCall(endpoint, method = 'GET', data = null) {
    const token = getToken();
    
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
        }
    };
    
    // Always add token if available (except for public auth endpoints)
    if (token && !isPublic) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        
        // Handle authentication errors
        if (response.status === 401 || response.status === 403) {
            const errorData = await response.json().catch(() => ({ error: 'Không có quyền truy cập' }));
            console.error('Auth error:', errorData);
            
            // Clear token and redirect if not already on login page
            if (token) {
                logout();
            } else {
                const currentPath = window.location.pathname;
                if (!currentPath.includes('login.html') && !currentPath.includes('register.html')) {
                    window.location.href = 'login.html';
                    return null;
                }
            }
            
            throw new Error(errorData.error || 'Không có quyền truy cập. Vui lòng đăng nhập lại.');
        }
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: `HTTP error! status: ${response.status}` }));
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}
