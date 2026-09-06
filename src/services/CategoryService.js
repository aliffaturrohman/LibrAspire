const CategoryRepository = require('../repositories/CategoryRepository');

class CategoryService {
  async getAll() {
    return CategoryRepository.getAll();
  }

  async getById(id) {
    const category = await CategoryRepository.getById(id);
    if (!category) {
      const error = new Error('Category not found');
      error.status = 404;
      error.errorCode = 'CATEGORY_NOT_FOUND';
      throw error;
    }
    return category;
  }

  async create(name, description) {
    const existing = await CategoryRepository.findByName(name);
    if (existing) {
      const error = new Error('Category name already exists');
      error.status = 409;
      error.errorCode = 'CATEGORY_ALREADY_EXISTS';
      throw error;
    }

    const result = await CategoryRepository.create(name, description);
    return { id: result.lastID, name, description };
  }

  async update(id, name, description) {
    await this.getById(id);

    const existing = await CategoryRepository.findByName(name);
    if (existing && existing.id !== id) {
      const error = new Error('Category name already exists');
      error.status = 409;
      error.errorCode = 'CATEGORY_ALREADY_EXISTS';
      throw error;
    }

    await CategoryRepository.update(id, name, description);
    return { id, name, description };
  }

  async delete(id) {
    await this.getById(id);

    const bookCount = await CategoryRepository.getAssociatedBookCount(id);
    if (bookCount > 0) {
      const error = new Error('Cannot delete category with associated books');
      error.status = 409;
      error.errorCode = 'CATEGORY_HAS_BOOKS';
      throw error;
    }

    await CategoryRepository.delete(id);
    return { success: true };
  }
}

module.exports = new CategoryService();
