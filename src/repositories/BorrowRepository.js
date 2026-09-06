const { get, query, run } = require('../config/db');

class BorrowRepository {
  async getAll(filters = {}) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT bt.id, bt.transaction_code as transactionCode, bt.borrow_date as borrowDate, bt.due_date as dueDate, bt.status, bt.notes,
             m.member_number as memberNumber, m.full_name as memberName, m.id as memberId,
             COUNT(bi.id) as totalItems, SUM(bi.quantity) as totalBooks
      FROM borrow_transactions bt
      JOIN members m ON bt.member_id = m.id
      LEFT JOIN borrow_items bi ON bt.id = bi.transaction_id
      WHERE m.deleted_at IS NULL
    `;

    const params = [];

    if (filters.memberId) {
      sql += ' AND bt.member_id = ?';
      params.push(filters.memberId);
    }

    if (filters.status) {
      sql += ' AND bt.status = ?';
      params.push(filters.status);
    }

    if (filters.search) {
      sql += ' AND (bt.transaction_code LIKE ? OR m.full_name LIKE ? OR m.member_number LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
    }

    sql += ' GROUP BY bt.id ORDER BY bt.borrow_date DESC, bt.id DESC';

    // Count before pagination
    let countSql = `SELECT COUNT(*) as count FROM (${sql})`;
    const countRow = await get(countSql, params);
    const totalItems = countRow ? countRow.count : 0;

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
    const transaction = await get(
      `SELECT bt.id, bt.transaction_code as transactionCode, bt.borrow_date as borrowDate, bt.due_date as dueDate, bt.status, bt.notes,
              m.id as memberId, m.member_number as memberNumber, m.full_name as memberName, m.phone as memberPhone,
              u.email as creatorEmail
       FROM borrow_transactions bt
       JOIN members m ON bt.member_id = m.id
       JOIN users u ON bt.created_by = u.id
       WHERE bt.id = ?`,
      [id]
    );

    if (!transaction) return null;

    // Get borrow items
    const items = await query(
      `SELECT bi.id, bi.quantity, b.id as bookId, b.title as bookTitle, b.isbn, b.cover_image as coverImage
       FROM borrow_items bi
       JOIN books b ON bi.book_id = b.id
       WHERE bi.transaction_id = ?`,
      [id]
    );

    transaction.items = items;

    // Check if returned details exist
    const returnRow = await get(
      `SELECT r.id, r.return_date as returnDate, r.late_days as lateDays, r.fine_amount as fineAmount, r.notes
       FROM returns r
       WHERE r.transaction_id = ?`,
      [id]
    );
    transaction.returnDetails = returnRow || null;

    return transaction;
  }

  async getActiveCountByMemberId(memberId) {
    // Total books currently borrowed by member (sum of quantities from BORROWED transactions)
    const row = await get(
      `SELECT SUM(bi.quantity) as count
       FROM borrow_transactions bt
       JOIN borrow_items bi ON bt.id = bi.transaction_id
       WHERE bt.member_id = ? AND bt.status = 'BORROWED'`,
      [memberId]
    );
    return row ? (row.count || 0) : 0;
  }

  async createTransaction(code, memberId, borrowDate, dueDate, notes, creatorId) {
    return run(
      `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
       VALUES (?, ?, ?, ?, 'BORROWED', ?, ?)`,
      [code, memberId, borrowDate, dueDate, notes, creatorId]
    );
  }

  async createItem(transactionId, bookId, quantity) {
    return run(
      `INSERT INTO borrow_items (transaction_id, book_id, quantity) 
       VALUES (?, ?, ?)`,
      [transactionId, bookId, quantity]
    );
  }

  async updateStatus(id, status) {
    return run(
      `UPDATE borrow_transactions 
       SET status = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [status, id]
    );
  }
}

module.exports = new BorrowRepository();
