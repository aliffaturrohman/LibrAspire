const { get, query } = require('../config/db');

class ReportRepository {
  async getDashboardStats() {
    const booksRow = await get('SELECT COUNT(*) as uniqueTitles, SUM(stock_total) as totalCopies, SUM(stock_available) as availableCopies FROM books WHERE deleted_at IS NULL');
    const membersRow = await get("SELECT COUNT(*) as activeMembers FROM members WHERE status = 'ACTIVE' AND deleted_at IS NULL");
    const finesRow = await get('SELECT SUM(fine_amount) as totalFines FROM returns');
    const activeBorrowsRow = await get("SELECT COUNT(*) as count FROM borrow_transactions WHERE status = 'BORROWED'");

    const topBooks = await query(
      `SELECT b.id, b.title, b.isbn, COUNT(bi.id) as borrowCount
       FROM borrow_items bi
       JOIN books b ON bi.book_id = b.id
       WHERE b.deleted_at IS NULL
       GROUP BY b.id
       ORDER BY borrowCount DESC
       LIMIT 5`
    );

    return {
      uniqueTitles: booksRow ? (booksRow.uniqueTitles || 0) : 0,
      totalCopies: booksRow ? (booksRow.totalCopies || 0) : 0,
      availableCopies: booksRow ? (booksRow.availableCopies || 0) : 0,
      borrowedCopies: booksRow ? ((booksRow.totalCopies || 0) - (booksRow.availableCopies || 0)) : 0,
      activeMembers: membersRow ? (membersRow.activeMembers || 0) : 0,
      totalFinesCollected: finesRow ? (finesRow.totalFines || 0) : 0,
      activeBorrowsCount: activeBorrowsRow ? (activeBorrowsRow.count || 0) : 0,
      topBooks
    };
  }

  async getBorrowingReport(startDate, endDate) {
    let sql = `
      SELECT bt.transaction_code as transactionCode, bt.borrow_date as borrowDate, bt.due_date as dueDate, bt.status,
             m.member_number as memberNumber, m.full_name as memberName,
             r.return_date as returnDate, r.late_days as lateDays, r.fine_amount as fineAmount
      FROM borrow_transactions bt
      JOIN members m ON bt.member_id = m.id
      LEFT JOIN returns r ON bt.id = r.transaction_id
      WHERE bt.borrow_date BETWEEN ? AND ?
      ORDER BY bt.borrow_date DESC
    `;
    return query(sql, [startDate, endDate]);
  }
}

module.exports = new ReportRepository();
