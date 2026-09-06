const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

describe('System Settings API Endpoints', () => {
  let adminToken = '';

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
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@library.com',
        password: 'Password123'
      });
    adminToken = res.body.data.token;
  });

  afterAll(async () => {
    await new Promise((resolve) => db.close(resolve));
  });

  test('GET /api/v1/settings - Success', async () => {
    const res = await request(app)
      .get('/api/v1/settings')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.library_name).toBeDefined();
    expect(res.body.data.max_borrow).toBeDefined();
  });

  test('PUT /api/v1/settings - Success Update', async () => {
    const res = await request(app)
      .put('/api/v1/settings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        library_name: 'LibrAspire',
        max_borrow: 8,
        borrow_duration: 14,
        fine_per_day: 6000
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    // Verify change is persisted
    const check = await request(app)
      .get('/api/v1/settings')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(check.body.data.library_name).toBe('LibrAspire');
    expect(check.body.data.max_borrow).toBe('8');
  });

  test('PUT /api/v1/settings - Validation Failure', async () => {
    const res = await request(app)
      .put('/api/v1/settings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        max_borrow: -5
      });

    expect(res.status).toBe(422);
    expect(res.body.success).toBe(false);
  });
});
