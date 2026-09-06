const { get, query, run } = require('../config/db');

class MemberRepository {
  async findByUserId(userId) {
    return get(
      `SELECT m.*, u.email, u.is_active 
       FROM members m
       JOIN users u ON m.user_id = u.id
       WHERE m.user_id = ? AND m.deleted_at IS NULL`,
      [userId]
    );
  }

  async findByMemberNumber(memberNumber) {
    return get(
      `SELECT m.*, u.email, u.is_active 
       FROM members m
       JOIN users u ON m.user_id = u.id
       WHERE m.member_number = ? AND m.deleted_at IS NULL`,
      [memberNumber]
    );
  }

  async getAll(filters = {}) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT m.id, m.member_number as memberNumber, m.full_name as fullName, m.phone, m.address, m.join_date as joinDate, m.status, u.email, u.is_active as isActive
      FROM members m
      JOIN users u ON m.user_id = u.id
      WHERE m.deleted_at IS NULL
    `;

    const params = [];

    if (filters.search) {
      sql += ' AND (m.full_name LIKE ? OR m.member_number LIKE ? OR u.email LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
    }

    if (filters.status) {
      sql += ' AND m.status = ?';
      params.push(filters.status);
    }

    sql += ' ORDER BY m.created_at DESC';

    // Count
    let countSql = `SELECT COUNT(*) as count FROM (${sql})`;
    const countRow = await get(countSql, params);
    const totalItems = countRow ? countRow.count : 0;

    // Limit / Offset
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

  async getById(id) {
    // Basic member details
    const member = await get(
      `SELECT m.id, m.user_id as userId, m.member_number as memberNumber, m.full_name as fullName, m.phone, m.address, m.join_date as joinDate, m.status, u.email, u.is_active as isActive
       FROM members m
       JOIN users u ON m.user_id = u.id
       WHERE m.id = ? AND m.deleted_at IS NULL`,
      [id]
    );

    if (!member) return null;

    // Active borrows count
    const borrowCountRow = await get(
      `SELECT COUNT(*) as count 
       FROM borrow_transactions 
       WHERE member_id = ? AND status = 'BORROWED'`,
      [id]
    );
    member.activeBorrowCount = borrowCountRow ? borrowCountRow.count : 0;

    // Fines total unpaid (queried from returns table)
    const finesRow = await get(
      `SELECT SUM(r.fine_amount) as total 
       FROM returns r
       JOIN borrow_transactions bt ON r.transaction_id = bt.id
       WHERE bt.member_id = ?`,
      [id]
    );
    member.unpaidFinesTotal = finesRow ? (finesRow.total || 0) : 0;

    return member;
  }

  async create(userId, memberNumber, fullName, phone, address) {
    return run(
      `INSERT INTO members (user_id, member_number, full_name, phone, address, join_date, status) 
       VALUES (?, ?, ?, ?, ?, DATE('now'), 'ACTIVE')`,
      [userId, memberNumber, fullName, phone, address]
    );
  }

  async update(id, fullName, phone, address) {
    return run(
      `UPDATE members 
       SET full_name = ?, phone = ?, address = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ? AND deleted_at IS NULL`,
      [fullName, phone, address, id]
    );
  }

  async updateStatus(id, status) {
    return run(
      `UPDATE members 
       SET status = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ? AND deleted_at IS NULL`,
      [status, id]
    );
  }

  async delete(id) {
    // Soft delete member
    await run(
      `UPDATE members 
       SET deleted_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [id]
    );

    // Disable linked user account
    const member = await get('SELECT user_id FROM members WHERE id = ?', [id]);
    if (member) {
      await run(
        `UPDATE users 
         SET is_active = 0, updated_at = CURRENT_TIMESTAMP 
         WHERE id = ?`,
        [member.user_id]
      );
    }
    return { success: true };
  }
}

module.exports = new MemberRepository();
