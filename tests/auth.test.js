const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

beforeAll(async () => {
  // Run migrations using the migration file
  const cp = require('child_process');
  const path = require('path');
  const migrateScript = path.join(__dirname, '../src/database/migrate.js');
  
  await new Promise((resolve, reject) => {
    // Run the migrations in a child process, prepending node's PATH
    cp.exec(`"${process.execPath}" "${migrateScript}"`, (err, stdout, stderr) => {
      if (err) {
        console.error('Migration execution failed inside tests:', stderr);
        return reject(err);
      }
      resolve();
    });
  });
});

afterAll(async () => {
  // Close database connection
  await new Promise((resolve) => db.close(resolve));
});

describe('Auth API Endpoints', () => {
  let adminToken = '';
  let memberToken = '';

  test('POST /api/v1/auth/login - Admin Success', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@library.com',
        password: 'Password123'
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.role).toBe('LIBRARIAN');
    adminToken = res.body.data.token;
  });

  test('POST /api/v1/auth/login - Member Success', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'member@example.com',
        password: 'Password123'
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.role).toBe('MEMBER');
    memberToken = res.body.data.token;
  });

  test('POST /api/v1/auth/login - Invalid Credentials', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@library.com',
        password: 'WrongPassword'
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.errorCode).toBe('AUTH_INVALID_CREDENTIALS');
  });

  test('GET /api/v1/auth/profile - Admin Profile Success', async () => {
    const res = await request(app)
      .get('/api/v1/auth/profile')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe('admin@library.com');
    expect(res.body.data.role).toBe('LIBRARIAN');
  });

  test('GET /api/v1/auth/profile - Unauthorized without token', async () => {
    const res = await request(app)
      .get('/api/v1/auth/profile');

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/v1/auth/register - Success', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        phone: '085566778899',
        password: 'Password123'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.memberNumber).toBeDefined();
    expect(res.body.data.email).toBe('jane@example.com');
  });

  test('POST /api/v1/auth/logout - Success', async () => {
    const res = await request(app)
      .post('/api/v1/auth/logout')
      .set('Authorization', `Bearer ${memberToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Logout successful');
  });

  test('PUT /api/v1/auth/change-password - Success', async () => {
    const res = await request(app)
      .put('/api/v1/auth/change-password')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({
        currentPassword: 'Password123',
        newPassword: 'NewPassword123'
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Password updated successfully');

    // Verify we can now login with the new password
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'member@example.com',
        password: 'NewPassword123'
      });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body.success).toBe(true);
  });

  test('PUT /api/v1/auth/change-password - Incorrect Old Password', async () => {
    const res = await request(app)
      .put('/api/v1/auth/change-password')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({
        currentPassword: 'WrongOldPassword123',
        newPassword: 'AnotherPassword123'
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errorCode).toBe('AUTH_INCORRECT_PASSWORD');
  });

  test('PUT /api/v1/auth/change-password - Same Password Block', async () => {
    const res = await request(app)
      .put('/api/v1/auth/change-password')
      .set('Authorization', `Bearer ${memberToken}`)
      .send({
        currentPassword: 'NewPassword123', // since we updated it in the previous test
        newPassword: 'NewPassword123'
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errorCode).toBe('AUTH_SAME_PASSWORD');
  });

  test('POST /api/v1/auth/register - Validation Error', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        fullName: '',
        email: 'invalid-email',
        phone: '085566778899',
        password: '123'
      });

    expect(res.status).toBe(422);
    expect(res.body.success).toBe(false);
    expect(res.body.errorCode).toBe('VALIDATION_ERROR');
    expect(res.body.errors.length).toBeGreaterThan(0);
  });
});
