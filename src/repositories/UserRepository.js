const { get, run } = require('../config/db');

class UserRepository {
  async findByEmail(email) {
    return get(
      `SELECT u.*, r.name as role 
       FROM users u 
       JOIN roles r ON u.role_id = r.id 
       WHERE u.email = ?`,
      [email]
    );
  }

  async findById(id) {
    return get(
      `SELECT u.id, u.email, u.is_active, u.last_login_at, u.created_at, r.name as role 
       FROM users u 
       JOIN roles r ON u.role_id = r.id 
       WHERE u.id = ?`,
      [id]
    );
  }

  async updatePassword(id, passwordHash) {
    return run(
      `UPDATE users 
       SET password_hash = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [passwordHash, id]
    );
  }

  async updateLastLogin(id) {
    return run(
      `UPDATE users 
       SET last_login_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [id]
    );
  }
}

module.exports = new UserRepository();
