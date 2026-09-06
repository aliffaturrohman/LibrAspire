const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserRepository = require('../repositories/UserRepository');
const MemberRepository = require('../repositories/MemberRepository');
const { JWT_SECRET } = require('../middleware/auth');
const { get, run } = require('../config/db');

class AuthService {
  async register(data) {
    const { fullName, email, phone, password } = data;

    // Check if user already exists
    const existingUser = await UserRepository.findByEmail(email);
    if (existingUser) {
      const error = new Error('Email already registered');
      error.status = 409;
      error.errorCode = 'AUTH_EMAIL_EXISTS';
      throw error;
    }

    // Auto-generate member number (e.g. MEM-XXXX)
    const countRow = await get('SELECT COUNT(*) as count FROM members');
    const memberCount = countRow ? countRow.count : 0;
    const memberNumber = `MEM-${(memberCount + 1).toString().padStart(4, '0')}`;

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Get member role ID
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
      "INSERT INTO members (user_id, member_number, full_name, phone, join_date, status) VALUES (?, ?, ?, ?, DATE('now'), 'ACTIVE')",
      [userId, memberNumber, fullName, phone]
    );

    // Audit log
    await run(
      "INSERT INTO audit_logs (user_id, module, action, object_id, description) VALUES (?, 'Authentication', 'REGISTER', ?, ?)",
      [userId, memberResult.lastID, `Public registration for member ${memberNumber}`]
    );

    return {
      userId,
      memberId: memberResult.lastID,
      memberNumber,
      fullName,
      email
    };
  }

  async login(email, password) {
    const user = await UserRepository.findByEmail(email);

    if (!user) {
      const error = new Error('Invalid email or password');
      error.status = 401;
      error.errorCode = 'AUTH_INVALID_CREDENTIALS';
      throw error;
    }

    if (!user.is_active) {
      const error = new Error('Account is inactive');
      error.status = 403;
      error.errorCode = 'AUTH_ACCOUNT_INACTIVE';
      throw error;
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      const error = new Error('Invalid email or password');
      error.status = 401;
      error.errorCode = 'AUTH_INVALID_CREDENTIALS';
      throw error;
    }

    // Update last login
    await UserRepository.updateLastLogin(user.id);

    // Fetch member detail if they are a MEMBER
    let member = null;
    if (user.role === 'MEMBER') {
      member = await MemberRepository.findByUserId(user.id);
    }

    // Generate JWT
    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role,
        email: user.email,
        memberId: member ? member.id : null
      },
      JWT_SECRET,
      { expiresIn: '30m' }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        member: member ? {
          id: member.id,
          memberNumber: member.member_number,
          fullName: member.full_name
        } : null
      }
    };
  }

  async getProfile(userId, role) {
    const user = await UserRepository.findById(userId);
    if (!user) {
      const error = new Error('User not found');
      error.status = 404;
      error.errorCode = 'USER_NOT_FOUND';
      throw error;
    }

    let member = null;
    if (role === 'MEMBER') {
      member = await MemberRepository.findByUserId(userId);
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      lastLoginAt: user.last_login_at,
      member: member ? {
        id: member.id,
        memberNumber: member.member_number,
        fullName: member.full_name,
        phone: member.phone,
        address: member.address,
        joinDate: member.join_date,
        status: member.status
      } : null
    };
  }

  async changePassword(userId, currentPassword, newPassword) {
    const user = await UserRepository.findByEmail(
      (await UserRepository.findById(userId)).email
    );

    if (!user) {
      const error = new Error('User not found');
      error.status = 404;
      error.errorCode = 'USER_NOT_FOUND';
      throw error;
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isMatch) {
      const error = new Error('Incorrect current password');
      error.status = 400;
      error.errorCode = 'AUTH_INCORRECT_PASSWORD';
      throw error;
    }

    if (currentPassword === newPassword) {
      const error = new Error('New password must be different from current password');
      error.status = 400;
      error.errorCode = 'AUTH_SAME_PASSWORD';
      throw error;
    }

    const saltRounds = 10;
    const newHash = await bcrypt.hash(newPassword, saltRounds);

    await UserRepository.updatePassword(userId, newHash);
    return { success: true };
  }
}

module.exports = new AuthService();
