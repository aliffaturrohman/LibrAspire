const SettingService = require('../services/SettingService');

class SettingController {
  async get(req, res, next) {
    try {
      const stats = await SettingService.getAll();
      res.status(200).json({
        success: true,
        data: stats.config,
        raw: stats.rows
      });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const userId = req.user.userId;
      await SettingService.updateAll(req.body, userId);
      res.status(200).json({
        success: true,
        message: 'Settings updated successfully'
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new SettingController();
