const ReportRepository = require('../repositories/ReportRepository');

class ReportService {
  async getDashboardStats() {
    return ReportRepository.getDashboardStats();
  }

  async getBorrowingReport(startDate, endDate) {
    const today = new Date().toISOString().split('T')[0];
    const defaultStart = new Date();
    defaultStart.setDate(defaultStart.getDate() - 30);
    const defaultStartStr = defaultStart.toISOString().split('T')[0];

    const start = startDate || defaultStartStr;
    const end = endDate || today;

    // Validate dates
    if (isNaN(Date.parse(start)) || isNaN(Date.parse(end))) {
      const error = new Error('Invalid date format');
      error.status = 422;
      error.errorCode = 'VALIDATION_ERROR';
      throw error;
    }

    if (new Date(start) > new Date(end)) {
      const error = new Error('Start date must be before or equal to end date');
      error.status = 400;
      error.errorCode = 'INVALID_DATE_RANGE';
      throw error;
    }

    const items = await ReportRepository.getBorrowingReport(start, end);
    return {
      startDate: start,
      endDate: end,
      items
    };
  }
}

module.exports = new ReportService();
