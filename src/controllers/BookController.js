const BookService = require('../services/BookService');
const { z } = require('zod');

const bookSchema = z.object({
  isbn: z.string().optional().nullable(),
  title: z.string().min(1, 'Judul buku harus diisi'),
  authorId: z.number().int('ID penulis harus integer'),
  publisherId: z.number().int('ID penerbit harus integer'),
  categoryId: z.number().int('ID kategori harus integer'),
  shelfId: z.number().int('ID rak harus integer'),
  publishYear: z.number().int().max(new Date().getFullYear(), 'Tahun terbit tidak boleh melebihi tahun berjalan').optional().nullable(),
  stockTotal: z.number().int().min(0, 'Total stok tidak boleh negatif'),
  coverImage: z.string().optional().nullable(),
  description: z.string().optional().nullable()
});

const updateBookSchema = bookSchema.extend({
  status: z.enum(['AVAILABLE', 'UNAVAILABLE', 'ARCHIVED']).optional()
});

class BookController {
  async list(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        search: req.query.search,
        categoryId: req.query.categoryId ? parseInt(req.query.categoryId) : undefined,
        authorId: req.query.authorId ? parseInt(req.query.authorId) : undefined,
        publisherId: req.query.publisherId ? parseInt(req.query.publisherId) : undefined,
        shelfId: req.query.shelfId ? parseInt(req.query.shelfId) : undefined,
        status: req.query.status,
        sort: req.query.sort,
        order: req.query.order
      };

      const result = await BookService.getAll(filters);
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
      const book = await BookService.getById(id);
      res.status(200).json({ success: true, data: book });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const parsed = bookSchema.safeParse(req.body);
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

      const book = await BookService.create(parsed.data);
      res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: { id: book.id }
      });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const parsed = updateBookSchema.safeParse(req.body);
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

      await BookService.update(id, parsed.data);
      res.status(200).json({
        success: true,
        message: 'Book updated successfully'
      });
    } catch (err) {
      next(err);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const status = req.body.status;

      await BookService.updateStatus(id, status);
      res.status(200).json({
        success: true,
        message: 'Book status updated successfully'
      });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      await BookService.delete(id);
      res.status(200).json({
        success: true,
        message: 'Book deleted successfully'
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new BookController();
