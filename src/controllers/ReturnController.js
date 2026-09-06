const ReturnService = require('../services/ReturnService');
const { z } = require('zod');

const returnSchema = z.object({
  transactionId: z.number().int('ID transaksi harus integer'),
  notes: z.string().optional().nullable(),
  returnDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD').optional().nullable()
});

class ReturnController {
  async create(req, res, next) {
    try {
      const parsed = returnSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(422).json({
          success: false,
          message: 'Validasi gagal',
          errorCode: 'VALIDATION_ERROR',
          errors: parsed.error.issues.map(issue => ({
            field: issue.path[0],
            message: issue.message
          }))
        });
      }

      const creatorId = req.user.userId;
      const result = await ReturnService.returnBooks(parsed.data, creatorId);

      res.status(201).json({
        success: true,
        message: 'Books returned successfully',
        data: result
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ReturnController();
