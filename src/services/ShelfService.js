const ShelfRepository = require('../repositories/ShelfRepository');

class ShelfService {
  async getAll() {
    return ShelfRepository.getAll();
  }

  async getById(id) {
    const shelf = await ShelfRepository.getById(id);
    if (!shelf) {
      const error = new Error('Shelf not found');
      error.status = 404;
      error.errorCode = 'SHELF_NOT_FOUND';
      throw error;
    }
    return shelf;
  }

  async create(code, name, location, description) {
    const existing = await ShelfRepository.findByCode(code);
    if (existing) {
      const error = new Error('Shelf code already exists');
      error.status = 409;
      error.errorCode = 'SHELF_ALREADY_EXISTS';
      throw error;
    }

    const result = await ShelfRepository.create(code, name, location, description);
    return { id: result.lastID, code, name, location, description };
  }

  async update(id, code, name, location, description) {
    await this.getById(id);

    const existing = await ShelfRepository.findByCode(code);
    if (existing && existing.id !== id) {
      const error = new Error('Shelf code already exists');
      error.status = 409;
      error.errorCode = 'SHELF_ALREADY_EXISTS';
      throw error;
    }

    await ShelfRepository.update(id, code, name, location, description);
    return { id, code, name, location, description };
  }

  async delete(id) {
    await this.getById(id);

    const bookCount = await ShelfRepository.getAssociatedBookCount(id);
    if (bookCount > 0) {
      const error = new Error('Cannot delete shelf with associated books');
      error.status = 409;
      error.errorCode = 'SHELF_HAS_BOOKS';
      throw error;
    }

    await ShelfRepository.delete(id);
    return { success: true };
  }
}

module.exports = new ShelfService();
