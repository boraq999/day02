// ============================================
// Global Variables
// ============================================
let currentUser = null;
let currentToken = null;
let currentEndpoint = null;
let baseUrl = 'http://localhost:5000';

// ============================================
// API Endpoints Configuration
// ============================================
const API_ENDPOINTS = {
    auth: {
        name: 'المصادقة (Auth)',
        icon: 'fa-key',
        color: 'purple',
        endpoints: [
            {
                name: 'تسجيل الدخول',
                method: 'POST',
                url: '/api/auth/login',
                requiresAuth: false,
                body: {
                    email: 'store@example.com',
                    password: 'store123'
                }
            },
            {
                name: 'الملف الشخصي',
                method: 'GET',
                url: '/api/auth/profile',
                requiresAuth: true
            }
        ]
    },
    admin: {
        name: 'المدير (Admin)',
        icon: 'fa-user-shield',
        color: 'purple',
        role: 'admin',
        endpoints: [
            {
                name: 'إنشاء مستخدم',
                method: 'POST',
                url: '/api/admin/users',
                body: {
                    name: 'مستخدم جديد',
                    email: 'newuser@example.com',
                    password: 'password123',
                    phone: '0501234567',
                    role: 'store'
                }
            },
            {
                name: 'تحديث مستخدم',
                method: 'PUT',
                url: '/api/admin/users/1',
                body: {
                    name: 'اسم محدث',
                    status: 'active'
                }
            },
            {
                name: 'عرض المستخدمين',
                method: 'GET',
                url: '/api/admin/users',
                queryParams: ['role', 'status']
            },
            {
                name: 'إنشاء متجر',
                method: 'POST',
                url: '/api/admin/stores',
                body: {
                    userId: 2,
                    name: 'متجر جديد',
                    phone: '0501234567',
                    address: 'الرياض',
                    zoneId: 1,
                    pickupDays: [1, 3]
                }
            },
            {
                name: 'عرض المتاجر',
                method: 'GET',
                url: '/api/admin/stores'
            },
            {
                name: 'إنشاء خطة اشتراك',
                method: 'POST',
                url: '/api/admin/subscription-plans',
                body: {
                    name: 'الباقة الذهبية',
                    monthlyFee: 1000,
                    includedShipments: 200,
                    freePickups: 10,
                    discountPercentage: 15
                }
            },
            {
                name: 'تفعيل اشتراك',
                method: 'POST',
                url: '/api/admin/stores/1/subscribe',
                body: {
                    planId: 1,
                    startDate: '2024-01-01',
                    endDate: '2024-12-31'
                }
            },
            {
                name: 'عرض جميع الشحنات',
                method: 'GET',
                url: '/api/admin/shipments',
                queryParams: ['status', 'storeId']
            },
            {
                name: 'اعتماد تسوية',
                method: 'PUT',
                url: '/api/admin/settlements/1/approve'
            }
        ]
    },
    store: {
        name: 'المتجر (Store)',
        icon: 'fa-store',
        color: 'blue',
        role: 'store',
        endpoints: [
            {
                name: 'إنشاء شحنة',
                method: 'POST',
                url: '/api/store/shipments',
                body: {
                    recipientName: 'أحمد محمد',
                    recipientPhone: '0501234567',
                    recipientAddress: 'شارع العليا، الرياض',
                    zoneId: 1,
                    codAmount: 500,
                    isFragile: false,
                    notes: 'يرجى التوصيل صباحاً',
                    items: [
                        {
                            itemName: 'هاتف ذكي',
                            quantity: 1,
                            unitPrice: 500,
                            totalPrice: 500
                        }
                    ]
                }
            },
            {
                name: 'عرض الشحنات',
                method: 'GET',
                url: '/api/store/shipments',
                queryParams: ['status', 'type']
            },
            {
                name: 'عرض شحنة محددة',
                method: 'GET',
                url: '/api/store/shipments/WB-XXXXX-XXXXX'
            },
            {
                name: 'طلب تجميع',
                method: 'POST',
                url: '/api/store/pickup',
                body: {
                    type: 'scheduled',
                    scheduledDate: '2024-12-25T10:00:00Z',
                    estimatedShipments: 5,
                    notes: 'لدي 5 شحنات جاهزة'
                }
            },
            {
                name: 'عرض التجميعات',
                method: 'GET',
                url: '/api/store/pickups'
            },
            {
                name: 'عرض المحفظة',
                method: 'GET',
                url: '/api/store/wallet'
            },
            {
                name: 'عرض التسويات',
                method: 'GET',
                url: '/api/store/settlements'
            },
            {
                name: 'طلب استبدال',
                method: 'POST',
                url: '/api/store/exchanges',
                body: {
                    originalShipmentId: 1,
                    reason: 'المنتج لا يطابق المواصفات'
                }
            }
        ]
    },
    picker: {
        name: 'مندوب التجميع (Picker)',
        icon: 'fa-box',
        color: 'green',
        role: 'picker',
        endpoints: [
            {
                name: 'عرض المهام',
                method: 'GET',
                url: '/api/picker/tasks'
            },
            {
                name: 'قبول مهمة',
                method: 'PUT',
                url: '/api/picker/tasks/1/accept'
            },
            {
                name: 'بدء التجميع',
                method: 'PUT',
                url: '/api/picker/tasks/1/start'
            },
            {
                name: 'إكمال التجميع',
                method: 'PUT',
                url: '/api/picker/tasks/1/complete',
                body: {
                    actualShipments: 5,
                    notes: 'تم التجميع بنجاح'
                }
            }
        ]
    },
    warehouse: {
        name: 'أمين المخزن (Warehouse)',
        icon: 'fa-warehouse',
        color: 'yellow',
        role: 'warehouse_manager',
        endpoints: [
            {
                name: 'الشحنات الواردة',
                method: 'GET',
                url: '/api/warehouse/inbound'
            },
            {
                name: 'استلام شحنة',
                method: 'PUT',
                url: '/api/warehouse/receive/1',
                body: {
                    warehouseId: 1,
                    aisle: 'A1',
                    shelf: 'S5'
                }
            },
            {
                name: 'عرض المخزون',
                method: 'GET',
                url: '/api/warehouse/inventory',
                queryParams: ['zoneId']
            },
            {
                name: 'صرف شحنة',
                method: 'PUT',
                url: '/api/warehouse/release/1'
            }
        ]
    },
    dispatcher: {
        name: 'مدير التوصيل (Dispatcher)',
        icon: 'fa-clipboard-list',
        color: 'indigo',
        role: 'dispatcher',
        endpoints: [
            {
                name: 'الشحنات الجاهزة',
                method: 'GET',
                url: '/api/dispatcher/ready',
                queryParams: ['zoneId']
            },
            {
                name: 'تعيين شحنة لسائق',
                method: 'POST',
                url: '/api/dispatcher/assign',
                body: {
                    shipmentId: 1,
                    driverId: 6
                }
            },
            {
                name: 'تعديل الأجرة',
                method: 'PUT',
                url: '/api/dispatcher/fee/1',
                body: {
                    deliveryFee: 35
                }
            },
            {
                name: 'إنشاء قائمة سير',
                method: 'POST',
                url: '/api/dispatcher/runsheets',
                body: {
                    driverId: 6,
                    shipmentIds: [1, 2, 3],
                    date: '2024-12-25'
                }
            },
            {
                name: 'عرض قوائم السير',
                method: 'GET',
                url: '/api/dispatcher/runsheets',
                queryParams: ['status', 'driverId']
            },
            {
                name: 'إغلاق قائمة سير',
                method: 'PUT',
                url: '/api/dispatcher/runsheets/1/close'
            }
        ]
    },
    driver: {
        name: 'مندوب التوصيل (Driver)',
        icon: 'fa-truck',
        color: 'red',
        role: 'driver',
        endpoints: [
            {
                name: 'قائمة السير اليومية',
                method: 'GET',
                url: '/api/driver/runsheet'
            },
            {
                name: 'تسليم شحنة',
                method: 'PUT',
                url: '/api/driver/shipments/1/deliver',
                body: {
                    recipientName: 'أحمد محمد',
                    codCollected: 500,
                    notes: 'تم التسليم بنجاح'
                }
            },
            {
                name: 'إرجاع شحنة',
                method: 'PUT',
                url: '/api/driver/shipments/1/return',
                body: {
                    failureReason: 'العميل غير متواجد',
                    notes: 'تم الاتصال 3 مرات'
                }
            },
            {
                name: 'توريد نقدية',
                method: 'POST',
                url: '/api/driver/remittance',
                body: {
                    runsheetId: 1,
                    totalAmount: 1500,
                    notes: 'توريد نقدية اليوم'
                }
            },
            {
                name: 'عرض المحفظة',
                method: 'GET',
                url: '/api/driver/wallet'
            }
        ]
    }
};

// ============================================
// Quick Fill Credentials
// ============================================
const CREDENTIALS = {
    admin: { email: 'admin@delivery.com', password: 'admin123' },
    store: { email: 'store@example.com', password: 'store123' },
    picker: { email: 'picker@delivery.com', password: 'picker123' },
    warehouse: { email: 'warehouse@delivery.com', password: 'warehouse123' },
    dispatcher: { email: 'dispatcher@delivery.com', password: 'dispatcher123' },
    driver: { email: 'driver@delivery.com', password: 'driver123' }
};

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    const savedToken = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('currentUser');
    const savedBaseUrl = localStorage.getItem('baseUrl');

    if (savedBaseUrl) {
        baseUrl = savedBaseUrl;
        document.getElementById('baseUrl').value = baseUrl;
    }

    if (savedToken && savedUser) {
        currentToken = savedToken;
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }

    // Login form submit
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Base URL change
    document.getElementById('baseUrl').addEventListener('change', (e) => {
        baseUrl = e.target.value;
        localStorage.setItem('baseUrl', baseUrl);
    });
});

// ============================================
// Quick Fill Function
// ============================================
function quickFill(role) {
    const creds = CREDENTIALS[role];
    document.getElementById('loginEmail').value = creds.email;
    document.getElementById('loginPassword').value = creds.password;
    document.getElementById('loginRole').value = creds.email;
}

// ============================================
// Login Handler
// ============================================
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const selectedRole = document.getElementById('loginRole').value;

    // Update base URL
    baseUrl = document.getElementById('baseUrl').value;
    localStorage.setItem('baseUrl', baseUrl);

    showLoading(true);
    hideError();

    try {
        const response = await fetch(`${baseUrl}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            currentToken = data.data.token;
            currentUser = data.data.user;

            // Save to localStorage
            localStorage.setItem('authToken', currentToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));

            showToast('تم تسجيل الدخول بنجاح!', 'success');
            showDashboard();
        } else {
            showError(data.message || 'فشل تسجيل الدخول');
        }
    } catch (error) {
        showError('خطأ في الاتصال بالخادم. تأكد من تشغيل الـ Backend');
    } finally {
        showLoading(false);
    }
}

// ============================================
// Show Dashboard
// ============================================
function showDashboard() {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('dashboardPage').classList.remove('hidden');

    // Update user info
    document.getElementById('userNameDisplay').textContent = currentUser.name;
    document.getElementById('userRoleDisplay').textContent = getRoleNameArabic(currentUser.role);

    // Load endpoints
    loadEndpoints();
}

// ============================================
// Load Endpoints
// ============================================
function loadEndpoints() {
    const container = document.getElementById('endpointsList');
    container.innerHTML = '';

    // Always show Auth endpoints
    renderEndpointGroup('auth', API_ENDPOINTS.auth);

    // Show role-specific endpoints
    Object.keys(API_ENDPOINTS).forEach(key => {
        const group = API_ENDPOINTS[key];
        if (key !== 'auth' && (!group.role || group.role === currentUser.role || currentUser.role === 'admin')) {
            renderEndpointGroup(key, group);
        }
    });
}

// ============================================
// Render Endpoint Group
// ============================================
function renderEndpointGroup(key, group) {
    const container = document.getElementById('endpointsList');

    const groupDiv = document.createElement('div');
    groupDiv.className = 'mb-4';

    // Group Header
    const header = document.createElement('div');
    header.className = `collapsible-header bg-${group.color}-50 text-${group.color}-700 px-4 py-3 rounded-lg font-semibold flex items-center justify-between`;
    header.innerHTML = `
        <span>
            <i class="fas ${group.icon} ml-2"></i>
            ${group.name}
        </span>
        <i class="fas fa-chevron-down transition-transform" id="chevron-${key}"></i>
    `;

    // Group Content
    const content = document.createElement('div');
    content.className = 'collapsible-content open mt-2 space-y-1';
    content.id = `content-${key}`;

    group.endpoints.forEach((endpoint, index) => {
        const item = document.createElement('div');
        item.className = 'endpoint-item flex items-center justify-between';
        item.onclick = () => selectEndpoint(key, index);

        const methodColor = getMethodColor(endpoint.method);
        item.innerHTML = `
            <div class="flex items-center space-x-2 space-x-reverse">
                <span class="px-2 py-1 rounded text-xs font-bold ${methodColor}">${endpoint.method}</span>
                <span class="text-sm">${endpoint.name}</span>
            </div>
            <i class="fas fa-chevron-left text-gray-400"></i>
        `;

        content.appendChild(item);
    });

    // Toggle functionality
    header.onclick = () => {
        content.classList.toggle('open');
        const chevron = document.getElementById(`chevron-${key}`);
        chevron.style.transform = content.classList.contains('open') ? 'rotate(0deg)' : 'rotate(-90deg)';
    };

    groupDiv.appendChild(header);
    groupDiv.appendChild(content);
    container.appendChild(groupDiv);
}

// ============================================
// Select Endpoint
// ============================================
function selectEndpoint(groupKey, endpointIndex) {
    const endpoint = API_ENDPOINTS[groupKey].endpoints[endpointIndex];
    currentEndpoint = endpoint;

    // Hide welcome, show tester
    document.getElementById('welcomeMessage').classList.add('hidden');
    document.getElementById('apiTesterPanel').classList.remove('hidden');
    document.getElementById('responseSection').classList.add('hidden');

    // Update method badge
    const methodBadge = document.getElementById('methodBadge');
    methodBadge.textContent = endpoint.method;
    methodBadge.className = `px-4 py-2 rounded-lg font-bold text-sm ${getMethodColor(endpoint.method)}`;

    // Update URL
    document.getElementById('requestUrl').value = baseUrl + endpoint.url;

    // Update auth token
    document.getElementById('authToken').value = endpoint.requiresAuth === false ? '' : `Bearer ${currentToken}`;

    // Show/hide body section
    const bodySection = document.getElementById('requestBodySection');
    if (endpoint.method === 'POST' || endpoint.method === 'PUT') {
        bodySection.classList.remove('hidden');
        document.getElementById('requestBody').value = endpoint.body ? JSON.stringify(endpoint.body, null, 2) : '';
    } else {
        bodySection.classList.add('hidden');
    }

    // Show/hide query params
    const querySection = document.getElementById('queryParamsSection');
    if (endpoint.queryParams && endpoint.queryParams.length > 0) {
        querySection.classList.remove('hidden');
        renderQueryParams(endpoint.queryParams);
    } else {
        querySection.classList.add('hidden');
    }

    // Highlight active endpoint
    document.querySelectorAll('.endpoint-item').forEach(item => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// ============================================
// Render Query Parameters
// ============================================
function renderQueryParams(params) {
    const container = document.getElementById('queryParamsContainer');
    container.innerHTML = '';

    params.forEach(param => {
        const div = document.createElement('div');
        div.className = 'flex items-center space-x-2 space-x-reverse';
        div.innerHTML = `
            <input type="checkbox" id="param-${param}" class="rounded">
            <label for="param-${param}" class="text-sm flex-1">${param}</label>
            <input type="text" id="value-${param}" placeholder="القيمة" class="px-3 py-2 border rounded-lg text-sm flex-1">
        `;
        container.appendChild(div);
    });
}

// ============================================
// Send Request
// ============================================
async function sendRequest() {
    if (!currentEndpoint) return;

    const url = document.getElementById('requestUrl').value;
    const token = document.getElementById('authToken').value;
    let body = null;

    // Get body if POST/PUT
    if (currentEndpoint.method === 'POST' || currentEndpoint.method === 'PUT') {
        const bodyText = document.getElementById('requestBody').value;
        if (bodyText.trim()) {
            try {
                body = JSON.parse(bodyText);
            } catch (e) {
                showToast('خطأ في صيغة JSON', 'error');
                return;
            }
        }
    }

    // Build query params
    let finalUrl = url;
    if (currentEndpoint.queryParams) {
        const params = [];
        currentEndpoint.queryParams.forEach(param => {
            const checkbox = document.getElementById(`param-${param}`);
            const input = document.getElementById(`value-${param}`);
            if (checkbox && checkbox.checked && input && input.value) {
                params.push(`${param}=${encodeURIComponent(input.value)}`);
            }
        });
        if (params.length > 0) {
            finalUrl += '?' + params.join('&');
        }
    }

    showLoading(true);

    const startTime = Date.now();

    try {
        const options = {
            method: currentEndpoint.method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = token;
        }

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(finalUrl, options);
        const endTime = Date.now();
        const responseTime = endTime - startTime;

        const data = await response.json();

        // Show response
        displayResponse(response.status, data, responseTime);

    } catch (error) {
        showToast('خطأ في الاتصال: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// ============================================
// Display Response
// ============================================
function displayResponse(status, data, time) {
    document.getElementById('responseSection').classList.remove('hidden');

    // Status code
    const statusDiv = document.getElementById('statusCode');
    statusDiv.textContent = status;
    if (status >= 200 && status < 300) {
        statusDiv.className = 'px-4 py-3 rounded-lg font-bold text-lg status-success';
    } else if (status >= 400) {
        statusDiv.className = 'px-4 py-3 rounded-lg font-bold text-lg status-error';
    } else {
        statusDiv.className = 'px-4 py-3 rounded-lg font-bold text-lg status-warning';
    }

    // Response time
    document.getElementById('responseTime').textContent = `${time} ms`;

    // Response body
    document.getElementById('responseBody').textContent = JSON.stringify(data, null, 2);

    // Scroll to response
    document.getElementById('responseSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// Copy Functions
// ============================================
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    element.select();
    document.execCommand('copy');
    showToast('تم النسخ!', 'success');
}

function copyResponse() {
    const response = document.getElementById('responseBody').textContent;
    navigator.clipboard.writeText(response);
    showToast('تم نسخ الرد!', 'success');
}

function copyCurl() {
    const url = document.getElementById('requestUrl').value;
    const token = document.getElementById('authToken').value;
    const method = currentEndpoint.method;
    let body = '';

    if (method === 'POST' || method === 'PUT') {
        const bodyText = document.getElementById('requestBody').value;
        if (bodyText.trim()) {
            body = ` -d '${bodyText.replace(/'/g, "\\'")}'`;
        }
    }

    const curl = `curl -X ${method} "${url}" -H "Content-Type: application/json"${token ? ` -H "Authorization: ${token}"` : ''}${body}`;

    navigator.clipboard.writeText(curl);
    showToast('تم نسخ أمر cURL!', 'success');
}

// ============================================
// Logout
// ============================================
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    currentToken = null;
    currentUser = null;

    document.getElementById('dashboardPage').classList.add('hidden');
    document.getElementById('loginPage').classList.remove('hidden');

    showToast('تم تسجيل الخروج', 'success');
}

// ============================================
// Helper Functions
// ============================================
function getMethodColor(method) {
    const colors = {
        GET: 'method-get',
        POST: 'method-post',
        PUT: 'method-put',
        DELETE: 'method-delete'
    };
    return colors[method] || 'bg-gray-500 text-white';
}

function getRoleNameArabic(role) {
    const names = {
        admin: 'المدير',
        store: 'المتجر',
        picker: 'مندوب التجميع',
        warehouse_manager: 'أمين المخزن',
        dispatcher: 'مدير التوصيل',
        driver: 'مندوب التوصيل'
    };
    return names[role] || role;
}

function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (show) {
        overlay.classList.remove('hidden');
    } else {
        overlay.classList.add('hidden');
    }
}

function showError(message) {
    const errorDiv = document.getElementById('loginError');
    const errorText = document.getElementById('loginErrorText');
    errorText.textContent = message;
    errorDiv.classList.remove('hidden');
}

function hideError() {
    document.getElementById('loginError').classList.add('hidden');
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.className = `fixed top-4 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-600' : 'bg-red-600'
    } text-white toast-show`;

    setTimeout(() => {
        toast.classList.add('toast-hide');
        setTimeout(() => {
            toast.classList.add('hidden');
            toast.classList.remove('toast-show', 'toast-hide');
        }, 300);
    }, 3000);
}
