import axiosInstance from '@/lib/axios';

const authService = {
  async login(credentials) {
    const response = await axiosInstance.post('/login', credentials);
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async register(userData) {
    const response = await axiosInstance.post('/register', userData);
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async logout() {
    try {
      await axiosInstance.post('/logout');
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
  },

  async getMe() {
    const response = await axiosInstance.get('/me');
    return response.data;
  },

  async forgotPassword(email) {
    const response = await axiosInstance.post('/forgot-password', { email });
    return response.data;
  },

  async resetPassword(data) {
    const response = await axiosInstance.post('/reset-password', data);
    return response.data;
  },

  getCurrentUser() {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  }
};

export default authService;
