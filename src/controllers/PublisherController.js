const PublisherService = require('../services/PublisherService');
const { z } = require('zod');

const publisherSchema = z.object({
  name: z.string().min(1, 'Nama penerbit harus diisi').max(100, 'Nama penerbit maksimal 100 karakter'),
  address: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  website: z.string().optional().nullable()
});

class PublisherController {
  async list(req, res, next) {
    try {
      const items = await PublisherService.getAll();
      res.status(200).json({ success: true, data: items });
    } catch (err) {
      next(err);
    }
  }

  async get(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const item = await PublisherService.getById(id);
      res.status(200).json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const parsed = publisherSchema.safeParse(req.body);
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

      const { name, address, phone, website } = parsed.data;
      const item = await PublisherService.create(name, address, phone, website);
      res.status(201).json({ success: true, message: 'Publisher created successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const parsed = publisherSchema.safeParse(req.body);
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

      const { name, address, phone, website } = parsed.data;
      const item = await PublisherService.update(id, name, address, phone, website);
      res.status(200).json({ success: true, message: 'Publisher updated successfully', data: item });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      await PublisherService.delete(id);
      res.status(200).json({ success: true, message: 'Publisher deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new PublisherController();
