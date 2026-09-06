const BorrowService = require('../services/BorrowService');
const { z } = require('zod');

const borrowSchema = z.object({
  memberId: z.number().int('ID anggota harus integer'),
  books: z.array(z.object({
    bookId: z.number().int('ID buku harus integer'),
    quantity: z.number().int().min(1, 'Jumlah minimal 1').default(1)
  })).min(1, 'Harus memilih minimal 1 buku'),
  notes: z.string().optional().nullable(),
  borrowDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD').optional().nullable()
});

class BorrowController {
  async list(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        memberId: req.user.role === 'MEMBER' ? req.user.memberId : (req.query.memberId ? parseInt(req.query.memberId) : undefined),
        status: req.query.status,
        search: req.user.role === 'MEMBER' ? undefined : req.query.search
      };
      
      const result = await BorrowService.getAll(filters);
      res.status(200).json({
        success: true,
        data: result.items,
        pagination: result.pagination
      });
    } catch (err) {
      next(err);
    }
  }

  async get(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const transaction = await BorrowService.getById(id);
      
      // Security check (IDOR prevention)
      if (req.user.role === 'MEMBER' && transaction.memberId !== req.user.memberId) {
        return res.status(403).json({
          success: false,
          message: 'Access denied to this transaction',
          errorCode: 'FORBIDDEN'
        });
      }

      res.status(200).json({
        success: true,
        data: transaction
      });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      // Create is Librarian-only (checked in router middleware)
      const parsed = borrowSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(422).json({
          success: false,
          message: 'Validasi gagal',
          errorCode: 'VALIDATION_ERROR',
          errors: parsed.error.issues.map(issue => ({
            field: issue.path[0] === 'books' ? `books[${issue.path[1]}].${issue.path[2]}` : issue.path[0],
            message: issue.message
          }))
        });
      }

      const creatorId = req.user.userId;
      const result = await BorrowService.borrowBooks(parsed.data, creatorId);

      res.status(201).json({
        success: true,
        message: 'Books borrowed successfully',
        data: result
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new BorrowController();
