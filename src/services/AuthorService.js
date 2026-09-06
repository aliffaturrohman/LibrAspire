const AuthorRepository = require('../repositories/AuthorRepository');

class AuthorService {
  async getAll() {
    return AuthorRepository.getAll();
  }

  async getById(id) {
    const author = await AuthorRepository.getById(id);
    if (!author) {
      const error = new Error('Author not found');
      error.status = 404;
      error.errorCode = 'AUTHOR_NOT_FOUND';
      throw error;
    }
    return author;
  }

  async create(name, biography) {
    const existing = await AuthorRepository.findByName(name);
    if (existing) {
      const error = new Error('Author name already exists');
      error.status = 409;
      error.errorCode = 'AUTHOR_ALREADY_EXISTS';
      throw error;
    }

    const result = await AuthorRepository.create(name, biography);
    return { id: result.lastID, name, biography };
  }

  async update(id, name, biography) {
    // Confirm existence
    await this.getById(id);

    const existing = await AuthorRepository.findByName(name);
    if (existing && existing.id !== id) {
      const error = new Error('Author name already exists');
      error.status = 409;
      error.errorCode = 'AUTHOR_ALREADY_EXISTS';
      throw error;
    }

    await AuthorRepository.update(id, name, biography);
    return { id, name, biography };
  }

  async delete(id) {
    await this.getById(id);

    // Check associated books
    const bookCount = await AuthorRepository.getAssociatedBookCount(id);
    if (bookCount > 0) {
      const error = new Error('Cannot delete author with associated books');
      error.status = 409;
      error.errorCode = 'AUTHOR_HAS_BOOKS';
      throw error;
    }

    await AuthorRepository.delete(id);
    return { success: true };
  }
}

module.exports = new AuthorService();
