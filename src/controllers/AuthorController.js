const AuthorService = require('../services/AuthorService');
const { z } = require('zod');

const authorSchema = z.object({
  name: z.string().min(1, 'Nama penulis harus diisi').max(100, 'Nama penulis maksimal 100 karakter'),
  biography: z.string().optional().nullable()
});

class AuthorController {
  async list(req, res, next) {
    try {
      const items = await AuthorService.getAll();
      res.status(200).json({ success: true, data: items });
    } catch (err) {
      next(err);
    }
  }

  async get(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const item = await AuthorService.getById(id);
      res.status(200).json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const parsed = authorSchema.safeParse(req.body);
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

      const { name, biography } = parsed.data;
      const item = await AuthorService.create(name, biography);
      res.status(201).json({ success: true, message: 'Author created successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const parsed = authorSchema.safeParse(req.body);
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

      const { name, biography } = parsed.data;
      const item = await AuthorService.update(id, name, biography);
      res.status(200).json({ success: true, message: 'Author updated successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      await AuthorService.delete(id);
      res.status(200).json({ success: true, message: 'Author deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthorController();
