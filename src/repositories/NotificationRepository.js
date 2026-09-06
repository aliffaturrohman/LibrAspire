const { get, query, run } = require('../config/db');

class NotificationRepository {
  async getAll(userId, filters = {}) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 10;
    const offset = (page - 1) * limit;

    const sql = `
      SELECT id, user_id as userId, title, message, type, is_read as isRead, created_at as createdAt
      FROM notifications
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;

    const countRow = await get(
      `SELECT COUNT(*) as count FROM notifications WHERE user_id = ?`,
      [userId]
    );
    const totalItems = countRow ? countRow.count : 0;

    const items = await query(sql, [userId, limit, offset]);

    return {
      items,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit)
      }
    };
  }

  async getById(id) {
    return get(
      `SELECT id, user_id as userId, title, message, type, is_read as isRead, created_at as createdAt
       FROM notifications
       WHERE id = ?`,
      [id]
    );
  }

  async create(userId, title, message, type = 'INFO') {
    return run(
      `INSERT INTO notifications (user_id, title, message, type, is_read) 
       VALUES (?, ?, ?, ?, 0)`,
      [userId, title, message, type]
    );
  }

  async markAsRead(id, userId) {
    return run(
      `UPDATE notifications 
       SET is_read = 1 
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );
  }

  async markAllAsRead(userId) {
    return run(
      `UPDATE notifications 
       SET is_read = 1 
       WHERE user_id = ?`,
      [userId]
    );
  }
}

module.exports = new NotificationRepository();
