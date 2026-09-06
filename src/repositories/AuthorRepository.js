const { query, get, run } = require('../config/db');

class AuthorRepository {
  async getAll() {
    return query('SELECT * FROM authors ORDER BY name ASC');
  }

  async getById(id) {
    return get('SELECT * FROM authors WHERE id = ?', [id]);
  }

  async findByName(name) {
    return get('SELECT * FROM authors WHERE name = ?', [name]);
  }

  async create(name, biography) {
    return run(
      'INSERT INTO authors (name, biography) VALUES (?, ?)',
      [name, biography]
    );
  }

  async update(id, name, biography) {
    return run(
      'UPDATE authors SET name = ?, biography = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, biography, id]
    );
  }

  async delete(id) {
    return run('DELETE FROM authors WHERE id = ?', [id]);
  }

  async getAssociatedBookCount(id) {
    const row = await get('SELECT COUNT(*) as count FROM books WHERE author_id = ?', [id]);
    return row ? row.count : 0;
  }
}

module.exports = new AuthorRepository();
