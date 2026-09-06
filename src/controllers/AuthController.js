const AuthService = require('../services/AuthService');
const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(8, 'Password minimal 8 karakter')
});

const registerSchema = z.object({
  fullName: z.string().min(1, 'Nama lengkap harus diisi').max(100, 'Nama lengkap maksimal 100 karakter'),
  email: z.string().email('Format email tidak valid'),
  phone: z.string().min(1, 'Nomor telepon harus diisi').max(20, 'Nomor telepon maksimal 20 digit'),
  password: z.string().min(8, 'Password minimal 8 karakter')
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Password lama harus diisi'),
  newPassword: z.string().min(8, 'Password baru minimal 8 karakter')
});

class AuthController {
  async register(req, res, next) {
    try {
      const parsed = registerSchema.safeParse(req.body);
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

      const result = await AuthService.register(parsed.data);

      res.status(201).json({
        success: true,
        message: 'Member registered successfully',
        data: result
      });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const parsed = loginSchema.safeParse(req.body);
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

      const { email, password } = parsed.data;
      const result = await AuthService.login(email, password);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result
      });
    } catch (err) {
      next(err);
    }
  }

  async logout(req, res, next) {
    try {
      res.status(200).json({
        success: true,
        message: 'Logout successful'
      });
    } catch (err) {
      next(err);
    }
  }

  async getProfile(req, res, next) {
    try {
      const { userId, role } = req.user;
      const profile = await AuthService.getProfile(userId, role);

      res.status(200).json({
        success: true,
        data: profile
      });
    } catch (err) {
      next(err);
    }
  }

  async changePassword(req, res, next) {
    try {
      const { userId } = req.user;
      const parsed = changePasswordSchema.safeParse(req.body);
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

      const { currentPassword, newPassword } = parsed.data;
      await AuthService.changePassword(userId, currentPassword, newPassword);

      res.status(200).json({
        success: true,
        message: 'Password updated successfully'
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
