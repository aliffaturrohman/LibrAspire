const SettingRepository = require('../repositories/SettingRepository');
const AuditLogRepository = require('../repositories/AuditLogRepository');

class SettingService {
  async getAll() {
    return SettingRepository.getAll();
  }

  async updateAll(settings, userId) {
    const { library_name, max_borrow, borrow_duration, fine_per_day } = settings;

    // Validation
    if (max_borrow !== undefined && (isNaN(parseInt(max_borrow)) || parseInt(max_borrow) < 0)) {
      const error = new Error('Max borrow must be a positive integer');
      error.status = 422;
      error.errorCode = 'VALIDATION_ERROR';
      throw error;
    }

    if (borrow_duration !== undefined && (isNaN(parseInt(borrow_duration)) || parseInt(borrow_duration) <= 0)) {
      const error = new Error('Borrow duration must be a positive integer greater than 0');
      error.status = 422;
      error.errorCode = 'VALIDATION_ERROR';
      throw error;
    }

    if (fine_per_day !== undefined && (isNaN(parseFloat(fine_per_day)) || parseFloat(fine_per_day) < 0)) {
      const error = new Error('Fine rate per day must be a positive number');
      error.status = 422;
      error.errorCode = 'VALIDATION_ERROR';
      throw error;
    }

    // Update in database
    if (library_name !== undefined) await SettingRepository.update('library_name', library_name, userId);
    if (max_borrow !== undefined) await SettingRepository.update('max_borrow', max_borrow, userId);
    if (borrow_duration !== undefined) await SettingRepository.update('borrow_duration', borrow_duration, userId);
    if (fine_per_day !== undefined) await SettingRepository.update('fine_per_day', fine_per_day, userId);

    // Audit log
    await AuditLogRepository.create(
      userId,
      'Settings',
      'UPDATE_SETTINGS',
      null,
      `Updated library parameters: Max Borrow=${max_borrow}, Borrow Duration=${borrow_duration}, Fine Rate=${fine_per_day}`
    );

    return { success: true };
  }
}

module.exports = new SettingService();
