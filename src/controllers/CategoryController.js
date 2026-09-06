const CategoryService = require('../services/CategoryService');
const { z } = require('zod');

const categorySchema = z.object({
  name: z.string().min(1, 'Nama kategori harus diisi').max(100, 'Nama kategori maksimal 100 karakter'),
  description: z.string().optional().nullable()
});

class CategoryController {
  async list(req, res, next) {
    try {
      const items = await CategoryService.getAll();
      res.status(200).json({ success: true, data: items });
    } catch (err) {
      next(err);
    }
  }

  async get(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const item = await CategoryService.getById(id);
      res.status(200).json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const parsed = categorySchema.safeParse(req.body);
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

      const { name, description } = parsed.data;
      const item = await CategoryService.create(name, description);
      res.status(201).json({ success: true, message: 'Category created successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const parsed = categorySchema.safeParse(req.body);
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

      const { name, description } = parsed.data;
      const item = await CategoryService.update(id, name, description);
      res.status(200).json({ success: true, message: 'Category updated successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      await CategoryService.delete(id);
      res.status(200).json({ success: true, message: 'Category deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new CategoryController();
