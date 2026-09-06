const ShelfService = require('../services/ShelfService');
const { z } = require('zod');

const shelfSchema = z.object({
  code: z.string().min(1, 'Kode rak harus diisi').max(50, 'Kode rak maksimal 50 karakter'),
  name: z.string().min(1, 'Nama rak harus diisi').max(100, 'Nama rak maksimal 100 karakter'),
  location: z.string().optional().nullable(),
  description: z.string().optional().nullable()
});

class ShelfController {
  async list(req, res, next) {
    try {
      const items = await ShelfService.getAll();
      res.status(200).json({ success: true, data: items });
    } catch (err) {
      next(err);
    }
  }

  async get(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const item = await ShelfService.getById(id);
      res.status(200).json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const parsed = shelfSchema.safeParse(req.body);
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

      const { code, name, location, description } = parsed.data;
      const item = await ShelfService.create(code, name, location, description);
      res.status(201).json({ success: true, message: 'Shelf created successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const parsed = shelfSchema.safeParse(req.body);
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

      const { code, name, location, description } = parsed.data;
      const item = await ShelfService.update(id, code, name, location, description);
      res.status(200).json({ success: true, message: 'Shelf updated successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      await ShelfService.delete(id);
      res.status(200).json({ success: true, message: 'Shelf deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ShelfController();
