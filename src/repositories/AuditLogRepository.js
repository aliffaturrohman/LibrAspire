const { get, query, run } = require('../config/db');

class AuditLogRepository {
  async create(userId, module, action, objectId, description) {
    return run(
      `INSERT INTO audit_logs (user_id, module, action, object_id, description) 
       VALUES (?, ?, ?, ?, ?)`,
      [userId, module, action, objectId, description]
    );
  }

  async getAll(filters = {}) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT a.id, a.module, a.action, a.object_id as objectId, a.description, a.created_at as createdAt, u.email as userEmail
      FROM audit_logs a
      LEFT JOIN users u ON a.user_id = u.id
      WHERE 1=1
    `;

    const params = [];

    if (filters.module) {
      sql += ' AND a.module = ?';
      params.push(filters.module);
    }

    if (filters.action) {
      sql += ' AND a.action = ?';
      params.push(filters.action);
    }

    if (filters.search) {
      sql += ' AND (a.description LIKE ? OR u.email LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    sql += ' ORDER BY a.created_at DESC';

    // Count
    let countSql = `SELECT COUNT(*) as count FROM (${sql})`;
    const countRow = await get(countSql, params);
    const totalItems = countRow ? countRow.count : 0;

    // Limit & Offset
    sql += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const items = await query(sql, params);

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
}

module.exports = new AuditLogRepository();
