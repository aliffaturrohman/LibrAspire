import axiosInstance from '@/lib/axios';

const loanService = {
  async getLoans(params = {}) {
    const response = await axiosInstance.get('/loans', { params });
    return response.data;
  },

  async getLoan(id) {
    const response = await axiosInstance.get(`/loans/${id}`);
    return response.data;
  },

  async requestLoan(bookId, notes = '') {
    const response = await axiosInstance.post('/loans/request', { 
      book_id: bookId, 
      notes 
    });
    return response.data;
  },

  async approveLoan(id) {
    const response = await axiosInstance.post(`/loans/${id}/approve`);
    return response.data;
  },

  async rejectLoan(id, reason = '') {
    const response = await axiosInstance.post(`/loans/${id}/reject`, { reason });
    return response.data;
  },

  async returnBook(id) {
    const response = await axiosInstance.post(`/loans/${id}/return`);
    return response.data;
  },

  async extendLoan(id) {
    const response = await axiosInstance.post(`/loans/${id}/extend`);
    return response.data;
  },

  async validateReturnCode(code) {
    const response = await axiosInstance.get(`/loans/validate/${code}`);
    return response.data;
  }
};

export default loanService;
