import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Configurar axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar respostas
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API de Autenticação
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  changePassword: (passwordData) => api.post('/auth/change-password', passwordData),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};

// API de Produtos
export const productsAPI = {
  getProducts: (params) => api.get('/products', { params }),
  getProduct: (id) => api.get(`/products/${id}`),
  getFeaturedProducts: () => api.get('/products/featured'),
  getCategories: () => api.get('/products/categories'),
  getRelatedProducts: (id) => api.get(`/products/${id}/related`),
  searchProducts: (query) => api.get('/products', { params: { q: query } }),
};

// API de Carrinho
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addItem: (data) => api.post('/cart/add', data),
  updateItem: (data) => api.put('/cart/update', data),
  removeItem: (data) => api.delete('/cart/remove', { data }),
  clearCart: () => api.delete('/cart/clear'),
  applyCoupon: (data) => api.post('/cart/coupon', data),
  removeCoupon: () => api.delete('/cart/coupon'),
  calculateShipping: (data) => api.post('/cart/shipping', data),
};

// API de Pedidos
export const ordersAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: (params) => api.get('/orders', { params }),
  getOrder: (id) => api.get(`/orders/${id}`),
  cancelOrder: (id) => api.put(`/orders/${id}/cancel`),
};

// API de Usuários
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  addAddress: (data) => api.post('/users/addresses', data),
  updateAddress: (id, data) => api.put(`/users/addresses/${id}`, data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  getUserOrders: (params) => api.get('/users/orders', { params }),
  getUserOrder: (id) => api.get(`/users/orders/${id}`),
  getUserStats: () => api.get('/users/stats'),
};

// API de Stripe
export const stripeAPI = {
  createPaymentIntent: (data) => api.post('/stripe/create-payment-intent', data),
  createPixPayment: (data) => api.post('/stripe/create-pix-payment', data),
  getPaymentMethods: () => api.get('/stripe/payment-methods'),
  getConfig: () => api.get('/stripe/config'),
  processRefund: (data) => api.post('/stripe/refund', data),
};

// API Administrativa
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getProducts: (params) => api.get('/admin/products', { params }),
  createProduct: (data) => api.post('/admin/products', data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`),
  updateProductStock: (id, data) => api.put(`/admin/products/${id}/stock`, data),
  
  getCategories: () => api.get('/admin/categories'),
  createCategory: (data) => api.post('/admin/categories', data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`),
  
  getOrders: (params) => api.get('/admin/orders', { params }),
  updateOrderStatus: (id, data) => api.put(`/admin/orders/${id}/status`, data),
  addTracking: (id, data) => api.put(`/admin/orders/${id}/tracking`, data),
  
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserRole: (id, data) => api.put(`/admin/users/${id}/role`, data),
  
  getStats: (params) => api.get('/admin/stats', { params }),
};

// Utilitários
export const apiUtils = {
  handleError: (error) => {
    if (error.response) {
      // Erro de resposta do servidor
      return {
        message: error.response.data?.message || 'Erro no servidor',
        status: error.response.status,
        data: error.response.data
      };
    } else if (error.request) {
      // Erro de rede
      return {
        message: 'Erro de conexão. Verifique sua internet.',
        status: 0,
        data: null
      };
    } else {
      // Outros erros
      return {
        message: error.message || 'Erro desconhecido',
        status: 0,
        data: null
      };
    }
  },
  
  isNetworkError: (error) => {
    return !error.response && error.request;
  },
  
  isServerError: (error) => {
    return error.response && error.response.status >= 500;
  },
  
  isClientError: (error) => {
    return error.response && error.response.status >= 400 && error.response.status < 500;
  }
};

export default api;
