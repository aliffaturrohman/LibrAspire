const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

describe('Member and Audit Log API Endpoints', () => {
  let adminToken = '';
  let memberId = 0;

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

  test('POST /api/v1/members - Success', async () => {
    const res = await request(app)
      .post('/api/v1/members')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        fullName: 'Bob Smith',
        email: 'bob@example.com',
        phone: '081122334455',
        address: 'Bandung',
        password: 'Password123'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.memberNumber).toBe('MBR0004'); // Since we seeded 3 members, Bob should be MBR0004!
    memberId = res.body.data.id;
  });

  test('GET /api/v1/members - List', async () => {
    const res = await request(app)
      .get('/api/v1/members')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBe(4); // 3 seeded + 1 created
  });

  test('GET /api/v1/members/:id - Detail', async () => {
    const res = await request(app)
      .get(`/api/v1/members/${memberId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.fullName).toBe('Bob Smith');
    expect(res.body.data.activeBorrowCount).toBe(0);
    expect(res.body.data.unpaidFinesTotal).toBe(0);
  });

  test('PATCH /api/v1/members/:id/status - Suspend', async () => {
    const res = await request(app)
      .patch(`/api/v1/members/${memberId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'SUSPENDED' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('SUSPENDED');
  });

  test('GET /api/v1/audit-logs - Check activity logged', async () => {
    const res = await request(app)
      .get('/api/v1/audit-logs')
      .set('Authorization', `Bearer ${adminToken}`)
      .query({ search: 'Bob Smith' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data[0].action).toBe('CREATE_MEMBER');
  });
});
