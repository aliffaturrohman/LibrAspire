const ReportService = require('../services/ReportService');

class ReportController {
  async getDashboard(req, res, next) {
    try {
      const stats = await ReportService.getDashboardStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (err) {
      next(err);
    }
  }

  async getReport(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const result = await ReportService.getBorrowingReport(startDate, endDate);
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ReportController();
