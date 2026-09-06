const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

describe('Reports and Dashboard API Endpoints', () => {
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

  test('GET /api/v1/reports/dashboard - Success', async () => {
    const res = await request(app)
      .get('/api/v1/reports/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.uniqueTitles).toBeDefined();
    expect(res.body.data.totalCopies).toBeDefined();
    expect(res.body.data.activeMembers).toBeDefined();
    expect(res.body.data.totalFinesCollected).toBeDefined();
    expect(res.body.data.topBooks).toBeInstanceOf(Array);
  });

  test('GET /api/v1/reports - Date Filter Success', async () => {
    const today = new Date().toISOString().split('T')[0];
    const res = await request(app)
      .get('/api/v1/reports')
      .set('Authorization', `Bearer ${adminToken}`)
      .query({
        startDate: '2026-01-01',
        endDate: today
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.startDate).toBe('2026-01-01');
    expect(res.body.data.items).toBeInstanceOf(Array);
  });
});
