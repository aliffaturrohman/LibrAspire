const { query, get, run } = require('../config/db');

class PublisherRepository {
  async getAll() {
    return query('SELECT * FROM publishers ORDER BY name ASC');
  }

  async getById(id) {
    return get('SELECT * FROM publishers WHERE id = ?', [id]);
  }

  async findByName(name) {
    return get('SELECT * FROM publishers WHERE name = ?', [name]);
  }

  async create(name, address, phone, website) {
    return run(
      'INSERT INTO publishers (name, address, phone, website) VALUES (?, ?, ?, ?)',
      [name, address, phone, website]
    );
  }

  async update(id, name, address, phone, website) {
    return run(
      `UPDATE publishers 
       SET name = ?, address = ?, phone = ?, website = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [name, address, phone, website, id]
    );
  }

  async delete(id) {
    return run('DELETE FROM publishers WHERE id = ?', [id]);
  }

  async getAssociatedBookCount(id) {
    const row = await get('SELECT COUNT(*) as count FROM books WHERE publisher_id = ?', [id]);
    return row ? row.count : 0;
  }
}

module.exports = new PublisherRepository();
