const { get, query, run } = require('../config/db');

class SettingRepository {
  async getAll() {
    const rows = await query('SELECT * FROM settings');
    // Map to a key-value object
    const config = {};
    rows.forEach(r => {
      config[r.setting_key] = r.setting_value;
    });
    return { rows, config };
  }

  async update(key, value, userId) {
    return run(
      `UPDATE settings 
       SET setting_value = ?, updated_by = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE setting_key = ?`,
      [value.toString(), userId, key]
    );
  }
}

module.exports = new SettingRepository();
