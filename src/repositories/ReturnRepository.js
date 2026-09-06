const { get, run } = require('../config/db');

class ReturnRepository {
  async createReturn(transactionId, returnedBy, returnDate, lateDays, fineAmount, notes) {
    return run(
      `INSERT INTO returns (transaction_id, returned_by, return_date, late_days, fine_amount, notes) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [transactionId, returnedBy, returnDate, lateDays, fineAmount, notes]
    );
  }

  async getByTransactionId(transactionId) {
    return get(
      `SELECT r.*, u.email as returnedByEmail 
       FROM returns r
       JOIN users u ON r.returned_by = u.id
       WHERE r.transaction_id = ?`,
      [transactionId]
    );
  }
}

module.exports = new ReturnRepository();
