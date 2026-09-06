const BookRepository = require('../repositories/BookRepository');
const AuthorRepository = require('../repositories/AuthorRepository');
const PublisherRepository = require('../repositories/PublisherRepository');
const CategoryRepository = require('../repositories/CategoryRepository');
const ShelfRepository = require('../repositories/ShelfRepository');

class BookService {
  async getAll(filters = {}) {
    return BookRepository.getAll(filters);
  }

  async getById(id) {
    const book = await BookRepository.getById(id);
    if (!book) {
      const error = new Error('Book not found');
      error.status = 404;
      error.errorCode = 'BOOK_NOT_FOUND';
      throw error;
    }
    return book;
  }

  async create(data) {
    if (data.isbn) {
      const existing = await BookRepository.findByIsbn(data.isbn);
      if (existing) {
        const error = new Error('ISBN already exists');
        error.status = 409;
        error.errorCode = 'BOOK_ALREADY_EXISTS';
        throw error;
      }
    }

    await this._validateRelations(data);

    const result = await BookRepository.create(data);
    return { id: result.lastID, ...data };
  }

  async update(id, data) {
    await this.getById(id);

    if (data.isbn) {
      const existing = await BookRepository.findByIsbn(data.isbn);
      if (existing && existing.id !== id) {
        const error = new Error('ISBN already exists');
        error.status = 409;
        error.errorCode = 'BOOK_ALREADY_EXISTS';
        throw error;
      }
    }

    await this._validateRelations(data);

    try {
      await BookRepository.update(id, data);
      return { id, ...data };
    } catch (err) {
      const error = new Error(err.message);
      error.status = 400;
      error.errorCode = 'BOOK_UPDATE_ERROR';
      throw error;
    }
  }

  async updateStatus(id, status) {
    await this.getById(id);
    
    const allowedStatuses = ['AVAILABLE', 'UNAVAILABLE', 'ARCHIVED'];
    if (!allowedStatuses.includes(status)) {
      const error = new Error('Invalid status value');
      error.status = 422;
      error.errorCode = 'VALIDATION_ERROR';
      throw error;
    }

    await BookRepository.updateStatus(id, status);
    return { id, status };
  }

  async delete(id) {
    await this.getById(id);

    const activeBorrows = await BookRepository.getActiveBorrowedCount(id);
    if (activeBorrows > 0) {
      const error = new Error('Cannot delete book that is currently borrowed');
      error.status = 409;
      error.errorCode = 'BOOK_CURRENTLY_BORROWED';
      throw error;
    }

    await BookRepository.delete(id);
    return { success: true };
  }

  async _validateRelations(data) {
    const author = await AuthorRepository.getById(data.authorId);
    if (!author) {
      const error = new Error('Author not found');
      error.status = 422;
      error.errorCode = 'AUTHOR_NOT_FOUND';
      throw error;
    }

    const publisher = await PublisherRepository.getById(data.publisherId);
    if (!publisher) {
      const error = new Error('Publisher not found');
      error.status = 422;
      error.errorCode = 'PUBLISHER_NOT_FOUND';
      throw error;
    }

    const category = await CategoryRepository.getById(data.categoryId);
    if (!category) {
      const error = new Error('Category not found');
      error.status = 422;
      error.errorCode = 'CATEGORY_NOT_FOUND';
      throw error;
    }

    const shelf = await ShelfRepository.getById(data.shelfId);
    if (!shelf) {
      const error = new Error('Shelf not found');
      error.status = 422;
      error.errorCode = 'SHELF_NOT_FOUND';
      throw error;
    }
  }
}

module.exports = new BookService();
