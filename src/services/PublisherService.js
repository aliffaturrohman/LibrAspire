const PublisherRepository = require('../repositories/PublisherRepository');

class PublisherService {
  async getAll() {
    return PublisherRepository.getAll();
  }

  async getById(id) {
    const publisher = await PublisherRepository.getById(id);
    if (!publisher) {
      const error = new Error('Publisher not found');
      error.status = 404;
      error.errorCode = 'PUBLISHER_NOT_FOUND';
      throw error;
    }
    return publisher;
  }

  async create(name, address, phone, website) {
    const existing = await PublisherRepository.findByName(name);
    if (existing) {
      const error = new Error('Publisher name already exists');
      error.status = 409;
      error.errorCode = 'PUBLISHER_ALREADY_EXISTS';
      throw error;
    }

    const result = await PublisherRepository.create(name, address, phone, website);
    return { id: result.lastID, name, address, phone, website };
  }

  async update(id, name, address, phone, website) {
    await this.getById(id);

    const existing = await PublisherRepository.findByName(name);
    if (existing && existing.id !== id) {
      const error = new Error('Publisher name already exists');
      error.status = 409;
      error.errorCode = 'PUBLISHER_ALREADY_EXISTS';
      throw error;
    }

    await PublisherRepository.update(id, name, address, phone, website);
    return { id, name, address, phone, website };
  }

  async delete(id) {
    await this.getById(id);

    const bookCount = await PublisherRepository.getAssociatedBookCount(id);
    if (bookCount > 0) {
      const error = new Error('Cannot delete publisher with associated books');
      error.status = 409;
      error.errorCode = 'PUBLISHER_HAS_BOOKS';
      throw error;
    }

    await PublisherRepository.delete(id);
    return { success: true };
  }
}

module.exports = new PublisherService();
