import axiosInstance from '@/lib/axios';

const categoryService = {
  async getCategories() {
    const response = await axiosInstance.get('/categories');
    return response.data;
  }
};

export default categoryService;
