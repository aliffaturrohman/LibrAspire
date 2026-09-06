const MemberRepository = require('../repositories/MemberRepository');
const UserRepository = require('../repositories/UserRepository');
const AuditLogRepository = require('../repositories/AuditLogRepository');
const { get, run } = require('../config/db');
const bcrypt = require('bcrypt');

class MemberService {
  async getAll(filters = {}) {
    return MemberRepository.getAll(filters);
  }

  async getById(id) {
    const member = await MemberRepository.getById(id);
    if (!member) {
      const error = new Error('Member not found');
      error.status = 404;
      error.errorCode = 'MEMBER_NOT_FOUND';
      throw error;
    }
    return member;
  }

  async create(data, creatorId = null) {
    const { fullName, email, phone, address, password } = data;

    // Check if email already registered
    const existingUser = await UserRepository.findByEmail(email);
    if (existingUser) {
      const error = new Error('Email already registered');
      error.status = 409;
      error.errorCode = 'AUTH_EMAIL_EXISTS';
      throw error;
    }

    // Auto-generate MBR-xxxx
    const countRow = await get('SELECT COUNT(*) as count FROM members');
    const memberCount = countRow ? countRow.count : 0;
    const memberNumber = `MBR${(memberCount + 1).toString().padStart(4, '0')}`;

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Get MEMBER role ID
    const memberRole = await get("SELECT id FROM roles WHERE name = 'MEMBER'");
    const roleId = memberRole ? memberRole.id : 1;

    // Insert user
    const userResult = await run(
      'INSERT INTO users (role_id, email, password_hash) VALUES (?, ?, ?)',
      [roleId, email, passwordHash]
    );
    const userId = userResult.lastID;

    // Insert member
    const memberResult = await run(
      "INSERT INTO members (user_id, member_number, full_name, phone, address, join_date, status) VALUES (?, ?, ?, ?, ?, DATE('now'), 'ACTIVE')",
      [userId, memberNumber, fullName, phone, address]
    );
    const memberId = memberResult.lastID;

    // Log Activity
    await AuditLogRepository.create(
      creatorId || userId,
      'Member Management',
      'CREATE_MEMBER',
      memberId,
      `Created member ${fullName} (${memberNumber})`
    );

    return {
      id: memberId,
      memberNumber,
      fullName,
      email,
      phone,
      address
    };
  }

  async update(id, data, creatorId) {
    await this.getById(id);

    const { fullName, phone, address } = data;
    await MemberRepository.update(id, fullName, phone, address);

    await AuditLogRepository.create(
      creatorId,
      'Member Management',
      'UPDATE_MEMBER',
      id,
      `Updated member profile for member ID ${id}`
    );

    return { id, fullName, phone, address };
  }

  async updateStatus(id, status, creatorId) {
    const member = await this.getById(id);

    const allowedStatuses = ['ACTIVE', 'INACTIVE', 'SUSPENDED'];
    if (!allowedStatuses.includes(status)) {
      const error = new Error('Invalid status value');
      error.status = 422;
      error.errorCode = 'VALIDATION_ERROR';
      throw error;
    }

    // Check if status is set to INACTIVE/SUSPENDED, but they have active borrowings
    if ((status === 'INACTIVE' || status === 'SUSPENDED') && member.activeBorrowCount > 0) {
      const error = new Error('Cannot deactivate or suspend member with active borrowings');
      error.status = 409;
      error.errorCode = 'MEMBER_HAS_ACTIVE_BORROWS';
      throw error;
    }

    await MemberRepository.updateStatus(id, status);

    // If status is INACTIVE, also deactivate user login
    const activeFlag = status === 'ACTIVE' ? 1 : 0;
    await run('UPDATE users SET is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [activeFlag, member.userId]);

    await AuditLogRepository.create(
      creatorId,
      'Member Management',
      'UPDATE_STATUS',
      id,
      `Updated status of member ID ${id} to ${status}`
    );

    return { id, status };
  }

  async delete(id, creatorId) {
    const member = await this.getById(id);

    if (member.activeBorrowCount > 0) {
      const error = new Error('Cannot delete member with active borrowings');
      error.status = 409;
      error.errorCode = 'MEMBER_HAS_ACTIVE_BORROWS';
      throw error;
    }

    await MemberRepository.delete(id);

    await AuditLogRepository.create(
      creatorId,
      'Member Management',
      'DELETE_MEMBER',
      id,
      `Soft deleted member ID ${id}`
    );

    return { success: true };
  }
}

module.exports = new MemberService();
