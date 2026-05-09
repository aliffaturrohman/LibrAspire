import axiosInstance from '@/lib/axios';

const userService = {
  async getUsers(params = {}) {
    const response = await axiosInstance.get('/users', { params });
    return response.data;
  },

  async getUser(id) {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  },

  async updateUser(id, data) {
    const response = await axiosInstance.put(`/users/${id}`, data);
    return response.data;
  },

  async toggleStatus(id) {
    const response = await axiosInstance.post(`/users/${id}/toggle-status`);
    return response.data;
  }
};

export default userService;
