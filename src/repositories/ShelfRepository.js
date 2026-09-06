const { query, get, run } = require('../config/db');

class ShelfRepository {
  async getAll() {
    return query(
      `SELECT s.*, COUNT(b.id) as book_count 
       FROM shelves s 
       LEFT JOIN books b ON s.id = b.shelf_id AND b.deleted_at IS NULL
       GROUP BY s.id 
       ORDER BY s.code ASC`
    );
  }

  async getById(id) {
    return get('SELECT * FROM shelves WHERE id = ?', [id]);
  }

  async findByCode(code) {
    return get('SELECT * FROM shelves WHERE code = ?', [code]);
  }

  async create(code, name, location, description) {
    return run(
      'INSERT INTO shelves (code, name, location, description) VALUES (?, ?, ?, ?)',
      [code, name, location, description]
    );
  }

  async update(id, code, name, location, description) {
    return run(
      `UPDATE shelves 
       SET code = ?, name = ?, location = ?, description = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [code, name, location, description, id]
    );
  }

  async delete(id) {
    return run('DELETE FROM shelves WHERE id = ?', [id]);
  }

  async getAssociatedBookCount(id) {
    const row = await get('SELECT COUNT(*) as count FROM books WHERE shelf_id = ? AND deleted_at IS NULL', [id]);
    return row ? row.count : 0;
  }
}

module.exports = new ShelfRepository();
