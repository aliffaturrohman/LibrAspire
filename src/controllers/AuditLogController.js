const AuditLogRepository = require('../repositories/AuditLogRepository');

class AuditLogController {
  async list(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        module: req.query.module,
        action: req.query.action,
        search: req.query.search
      };

      const result = await AuditLogRepository.getAll(filters);
      res.status(200).json({
        success: true,
        data: result.items,
        pagination: result.pagination
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuditLogController();
