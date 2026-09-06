const { query, get, run } = require('../config/db');

class CategoryRepository {
  async getAll() {
    return query(
      `SELECT c.*, COUNT(b.id) as book_count 
       FROM categories c 
       LEFT JOIN books b ON c.id = b.category_id AND b.deleted_at IS NULL
       GROUP BY c.id 
       ORDER BY c.name ASC`
    );
  }

  async getById(id) {
    return get('SELECT * FROM categories WHERE id = ?', [id]);
  }

  async findByName(name) {
    return get('SELECT * FROM categories WHERE name = ?', [name]);
  }

  async create(name, description) {
    return run(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description]
    );
  }

  async update(id, name, description) {
    return run(
      `UPDATE categories 
       SET name = ?, description = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [name, description, id]
    );
  }

  async delete(id) {
    return run('DELETE FROM categories WHERE id = ?', [id]);
  }

  async getAssociatedBookCount(id) {
    const row = await get('SELECT COUNT(*) as count FROM books WHERE category_id = ? AND deleted_at IS NULL', [id]);
    return row ? row.count : 0;
  }
}

module.exports = new CategoryRepository();
