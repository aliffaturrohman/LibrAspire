const BorrowRepository = require('../repositories/BorrowRepository');
const MemberRepository = require('../repositories/MemberRepository');
const AuditLogRepository = require('../repositories/AuditLogRepository');
const BookRepository = require('../repositories/BookRepository');
const { get, run } = require('../config/db');

class BorrowService {
  async getAll(filters = {}) {
    return BorrowRepository.getAll(filters);
  }

  async getById(id) {
    const transaction = await BorrowRepository.getById(id);
    if (!transaction) {
      const error = new Error('Transaction not found');
      error.status = 404;
      error.errorCode = 'TRANSACTION_NOT_FOUND';
      throw error;
    }
    return transaction;
  }

  async borrowBooks(data, creatorId) {
    const { memberId, books, notes } = data;

    // Verify member exists & is active
    const member = await MemberRepository.getById(memberId);
    if (!member) {
      const error = new Error('Member not found');
      error.status = 404;
      error.errorCode = 'MEMBER_NOT_FOUND';
      throw error;
    }

    if (member.status !== 'ACTIVE') {
      const error = new Error(`Member is not active. Current status: ${member.status}`);
      error.status = 403;
      error.errorCode = 'MEMBER_INACTIVE';
      throw error;
    }

    // Load configurations from settings
    const maxBorrowRow = await get("SELECT setting_value FROM settings WHERE setting_key = 'max_borrow'");
    const maxBorrow = maxBorrowRow ? parseInt(maxBorrowRow.setting_value) : 5;

    const borrowDurationRow = await get("SELECT setting_value FROM settings WHERE setting_key = 'borrow_duration'");
    const borrowDuration = borrowDurationRow ? parseInt(borrowDurationRow.setting_value) : 7;

    // Check currently active borrows quantity
    const activeCount = await BorrowRepository.getActiveCountByMemberId(memberId);
    
    // Calculate total requested books quantity
    const requestedQty = books.reduce((acc, b) => acc + (b.quantity || 1), 0);

    if (activeCount + requestedQty > maxBorrow) {
      const error = new Error(`Borrowing limit exceeded. Maximum allowed: ${maxBorrow}. Currently borrowing: ${activeCount}. Requested: ${requestedQty}`);
      error.status = 400;
      error.errorCode = 'BORROW_LIMIT_EXCEEDED';
      throw error;
    }

    // Dates
    const borrowDate = data.borrowDate || new Date().toISOString().split('T')[0];
    const bDateObj = new Date(borrowDate);
    bDateObj.setDate(bDateObj.getDate() + borrowDuration);
    const dueDate = bDateObj.toISOString().split('T')[0];

    // Unique transaction code (TRX + TIMESTAMP + RANDOM NUMBER)
    const transactionCode = `TRX${Date.now()}${Math.floor(100 + Math.random() * 900)}`;

    try {
      // Begin transaction manually or sequence queries
      const trxResult = await BorrowRepository.createTransaction(
        transactionCode,
        memberId,
        borrowDate,
        dueDate,
        notes || null,
        creatorId
      );
      const transactionId = trxResult.lastID;

      // Insert items one by one
      for (const item of books) {
        const book = await BookRepository.getById(item.bookId);
        if (!book) {
          throw new Error(`Book ID ${item.bookId} not found in catalog`);
        }

        // Database trigger trg_validate_stock will automatically block if stock < quantity
        await BorrowRepository.createItem(transactionId, item.bookId, item.quantity || 1);
      }

      // Log activity
      await AuditLogRepository.create(
        creatorId,
        'Borrowings',
        'BORROW_BOOKS',
        transactionId,
        `Borrowed ${requestedQty} books for member ${member.fullName} (${member.memberNumber})`
      );

      // Create notification for member user
      await run(
        "INSERT INTO notifications (user_id, title, message, type, is_read) VALUES (?, 'Peminjaman Buku Berhasil', ?, 'SUCCESS', 0)",
        [
          member.userId,
          `Anda berhasil meminjam ${requestedQty} buku dengan kode transaksi ${transactionCode}. Batas waktu pengembalian adalah ${dueDate}.`
        ]
      );

      return {
        transactionId,
        transactionCode,
        borrowDate,
        dueDate,
        status: 'BORROWED'
      };

    } catch (err) {
      // Map SQLite trigger errors into friendly messages
      let message = err.message;
      if (err.message.includes('Insufficient stock')) {
        message = 'One or more selected books do not have sufficient stock';
      }
      const error = new Error(message);
      error.status = 400;
      error.errorCode = 'BORROW_TRANSACTION_FAILED';
      throw error;
    }
  }
}

module.exports = new BorrowService();
