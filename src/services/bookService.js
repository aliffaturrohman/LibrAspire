import axiosInstance from '@/lib/axios';

const bookService = {
  async getBooks(params = {}) {
    const response = await axiosInstance.get('/books', { params });
    return response.data;
  },

  async getBook(id) {
    const response = await axiosInstance.get(`/books/${id}`);
    return response.data;
  },

  async createBook(formData) {
    // Using multipart/form-data for image upload
    const response = await axiosInstance.post('/books', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async updateBook(id, formData) {
    // Laravel spoofing for PUT with multipart/form-data
    if (formData instanceof FormData) {
      formData.append('_method', 'PUT');
    }
    
    const response = await axiosInstance.post(`/books/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async deleteBook(id) {
    const response = await axiosInstance.delete(`/books/${id}`);
    return response.data;
  }
};

export default bookService;
