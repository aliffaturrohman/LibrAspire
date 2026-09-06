const NotificationService = require('../services/NotificationService');

class NotificationController {
  async list(req, res, next) {
    try {
      const userId = req.user.userId;
      const filters = {
        page: req.query.page,
        limit: req.query.limit
      };

      const result = await NotificationService.getAll(userId, filters);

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
      const userId = req.user.userId;

      const notification = await NotificationService.getById(id, userId);

      res.status(200).json({
        success: true,
        data: notification
      });
    } catch (err) {
      next(err);
    }
  }

  async markAsRead(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const userId = req.user.userId;

      await NotificationService.markAsRead(id, userId);

      res.status(200).json({
        success: true,
        message: 'Notification marked as read'
      });
    } catch (err) {
      next(err);
    }
  }

  async markAllAsRead(req, res, next) {
    try {
      const userId = req.user.userId;

      await NotificationService.markAllAsRead(userId);

      res.status(200).json({
        success: true,
        message: 'All notifications marked as read'
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new NotificationController();
