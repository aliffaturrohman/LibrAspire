const MemberService = require('../services/MemberService');
const { z } = require('zod');

const memberCreateSchema = z.object({
  fullName: z.string().min(1, 'Nama lengkap harus diisi').max(100, 'Nama lengkap maksimal 100 karakter'),
  email: z.string().email('Format email tidak valid'),
  phone: z.string().min(1, 'Nomor telepon harus diisi').max(20, 'Nomor telepon maksimal 20 digit'),
  address: z.string().optional().nullable(),
  password: z.string().min(8, 'Password minimal 8 karakter')
});

const memberUpdateSchema = z.object({
  fullName: z.string().min(1, 'Nama lengkap harus diisi').max(100, 'Nama lengkap maksimal 100 karakter'),
  phone: z.string().min(1, 'Nomor telepon harus diisi').max(20, 'Nomor telepon maksimal 20 digit'),
  address: z.string().optional().nullable()
});

class MemberController {
  async list(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        search: req.query.search,
        status: req.query.status
      };
      const result = await MemberService.getAll(filters);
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
      const member = await MemberService.getById(id);
      res.status(200).json({ success: true, data: member });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const parsed = memberCreateSchema.safeParse(req.body);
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

      const creatorId = req.user ? req.user.userId : null;
      const member = await MemberService.create(parsed.data, creatorId);

      res.status(201).json({
        success: true,
        message: 'Member created successfully',
        data: member
      });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const parsed = memberUpdateSchema.safeParse(req.body);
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
      const member = await MemberService.update(id, parsed.data, creatorId);

      res.status(200).json({
        success: true,
        message: 'Member updated successfully',
        data: member
      });
    } catch (err) {
      next(err);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;

      const creatorId = req.user.userId;
      const result = await MemberService.updateStatus(id, status, creatorId);

      res.status(200).json({
        success: true,
        message: 'Member status updated successfully',
        data: result
      });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const creatorId = req.user.userId;

      await MemberService.delete(id, creatorId);

      res.status(200).json({
        success: true,
        message: 'Member deleted successfully'
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new MemberController();
