const request = require('supertest');
const app = require('../src/app');
const { db, run, get } = require('../src/config/db');

describe('Notifications API Endpoints', () => {
  let adminToken = '';
  let memberToken = '';
  let adminUserId = null;
  let memberUserId = null;

  beforeAll(async () => {
    // Run migrations using the migration file
    const cp = require('child_process');
    const path = require('path');
    const migrateScript = path.join(__dirname, '../src/database/migrate.js');
    
    await new Promise((resolve, reject) => {
      cp.exec(`"${process.execPath}" "${migrateScript}"`, (err, stdout, stderr) => {
        if (err) return reject(err);
        resolve();
      });
    });

    // Login as Admin to get token
    const adminLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@library.com',
        password: 'Password123'
      });
    adminToken = adminLogin.body.data.token;
    adminUserId = adminLogin.body.data.user.id;

    // Login as Member to get token
    const memberLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'member@example.com',
        password: 'Password123'
      });
    memberToken = memberLogin.body.data.token;
    memberUserId = memberLogin.body.data.user.id;
  });

  afterAll(async () => {
    await new Promise((resolve) => db.close(resolve));
  });

  test('GET /api/v1/notifications - Unauthenticated Block', async () => {
    const res = await request(app).get('/api/v1/notifications');
    expect(res.status).toBe(401);
  });

  test('GET /api/v1/notifications - Authenticated Empty or Seeded List', async () => {
    const res = await request(app)
      .get('/api/v1/notifications')
      .set('Authorization', `Bearer ${memberToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('PATCH /api/v1/notifications/:id/read & IDOR Prevention', async () => {
    // Insert a dummy notification for member user
    const insertResult = await run(
      "INSERT INTO notifications (user_id, title, message, type, is_read) VALUES (?, 'Test Title', 'Test Msg', 'INFO', 0)",
      [memberUserId]
    );
    const notificationId = insertResult.lastID;

    // Attempt to read it as admin (should return 403 Forbidden because of IDOR check)
    const idorRes = await request(app)
      .patch(`/api/v1/notifications/${notificationId}/read`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(idorRes.status).toBe(403);

    // Read it as the owner member (should succeed)
    const successRes = await request(app)
      .patch(`/api/v1/notifications/${notificationId}/read`)
      .set('Authorization', `Bearer ${memberToken}`);
    expect(successRes.status).toBe(200);
    expect(successRes.body.success).toBe(true);

    // Verify is_read is updated in database
    const row = await get("SELECT is_read FROM notifications WHERE id = ?", [notificationId]);
    expect(row.is_read).toBe(1);
  });

  test('PATCH /api/v1/notifications/read-all', async () => {
    // Insert two unread notifications for member
    await run(
      "INSERT INTO notifications (user_id, title, message, type, is_read) VALUES (?, 'A', 'B', 'INFO', 0)",
      [memberUserId]
    );
    await run(
      "INSERT INTO notifications (user_id, title, message, type, is_read) VALUES (?, 'X', 'Y', 'INFO', 0)",
      [memberUserId]
    );

    // Mark all as read
    const res = await request(app)
      .patch('/api/v1/notifications/read-all')
      .set('Authorization', `Bearer ${memberToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    // Query unread count for member
    const unreadRow = await get(
      "SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = 0",
      [memberUserId]
    );
    expect(unreadRow.count).toBe(0);
  });
});
