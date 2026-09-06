const NotificationRepository = require('../repositories/NotificationRepository');

class NotificationService {
  async getAll(userId, filters = {}) {
    return NotificationRepository.getAll(userId, filters);
  }

  async getById(id, userId) {
    const notification = await NotificationRepository.getById(id);
    if (!notification) {
      const error = new Error('Notification not found');
      error.status = 404;
      error.errorCode = 'NOTIFICATION_NOT_FOUND';
      throw error;
    }

    // IDOR security check
    if (notification.userId !== userId) {
      const error = new Error('Access denied to this notification');
      error.status = 403;
      error.errorCode = 'FORBIDDEN';
      throw error;
    }

    return notification;
  }

  async create(userId, title, message, type = 'INFO') {
    return NotificationRepository.create(userId, title, message, type);
  }

  async markAsRead(id, userId) {
    // Check if exists and belongs to user
    await this.getById(id, userId);
    return NotificationRepository.markAsRead(id, userId);
  }

  async markAllAsRead(userId) {
    return NotificationRepository.markAllAsRead(userId);
  }
}

module.exports = new NotificationService();
