const ReturnRepository = require('../repositories/ReturnRepository');
const BorrowRepository = require('../repositories/BorrowRepository');
const AuditLogRepository = require('../repositories/AuditLogRepository');
const { get, run } = require('../config/db');

class ReturnService {
  async returnBooks(data, creatorId) {
    const { transactionId, notes } = data;

    // Get borrow transaction details
    const transaction = await BorrowRepository.getById(transactionId);
    if (!transaction) {
      const error = new Error('Borrow transaction not found');
      error.status = 404;
      error.errorCode = 'TRANSACTION_NOT_FOUND';
      throw error;
    }

    if (transaction.status !== 'BORROWED') {
      const error = new Error(`Transaction is already processed. Current status: ${transaction.status}`);
      error.status = 400;
      error.errorCode = 'TRANSACTION_ALREADY_CLOSED';
      throw error;
    }

    // Dates
    const returnDate = data.returnDate || new Date().toISOString().split('T')[0];
    const rDateObj = new Date(returnDate);
    const dDateObj = new Date(transaction.dueDate);

    // Calculate late days
    const diffTime = rDateObj - dDateObj;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const lateDays = diffDays > 0 ? diffDays : 0;

    // Fetch fine rate per day from settings
    const fineRateRow = await get("SELECT setting_value FROM settings WHERE setting_key = 'fine_per_day'");
    const fineRate = fineRateRow ? parseFloat(fineRateRow.setting_value) : 5000;

    // Fine calculation
    const fineAmount = lateDays * fineRate;

    // Create return record (triggers trg_restore_book_stock and status update to RETURNED in DB)
    const result = await ReturnRepository.createReturn(
      transactionId,
      creatorId,
      returnDate,
      lateDays,
      fineAmount,
      notes || null
    );

    // Check if member needs status updates (e.g. if they have unpaid fines, but we check member state)
    // Log activity
    await AuditLogRepository.create(
      creatorId,
      'Borrowings',
      'RETURN_BOOKS',
      transactionId,
      `Returned books for transaction ${transaction.transactionCode}. Late days: ${lateDays}. Fine: ${fineAmount} IDR`
    );

    // Create notification for member user
    const memberUserRow = await get("SELECT user_id FROM members WHERE id = ?", [transaction.memberId]);
    const memberUserId = memberUserRow ? memberUserRow.user_id : null;
    if (memberUserId) {
      await run(
        "INSERT INTO notifications (user_id, title, message, type, is_read) VALUES (?, 'Pengembalian Buku Berhasil', ?, 'SUCCESS', 0)",
        [
          memberUserId,
          `Buku dengan kode transaksi ${transaction.transactionCode} telah berhasil dikembalikan. Terlambat: ${lateDays} hari. Denda: ${fineAmount} IDR.`
        ]
      );
    }

    return {
      returnId: result.lastID,
      transactionId,
      returnDate,
      lateDays,
      fineAmount,
      notes
    };
  }
}

module.exports = new ReturnService();
