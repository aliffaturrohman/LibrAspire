const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

describe('Borrow and Return API Endpoints', () => {
  let adminToken = '';
  let memberId = 0;
  let bookId1 = 0;
  let bookId2 = 0;
  let transactionId = 0;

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

    // Create a Member for testing
    const mRes = await request(app)
      .post('/api/v1/members')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        fullName: 'Charlie Green',
        email: 'charlie@example.com',
        phone: '08122334455',
        address: 'Surabaya',
        password: 'Password123'
      });
    memberId = mRes.body.data.id;

    // Create books with stocks
    const catRes = await request(app)
      .post('/api/v1/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Tech' });
    const catId = catRes.body.data.id;

    const authRes = await request(app)
      .post('/api/v1/authors')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Douglas Crockford' });
    const authId = authRes.body.data.id;

    const pubRes = await request(app)
      .post('/api/v1/publishers')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'O Reilly' });
    const pubId = pubRes.body.data.id;

    const shelfRes = await request(app)
      .post('/api/v1/shelves')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ code: 'B9', name: 'Tech Rack 9' });
    const shelfId = shelfRes.body.data.id;

    const bRes1 = await request(app)
      .post('/api/v1/books')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        isbn: '978-0596517748',
        title: 'JavaScript: The Good Parts',
        authorId: authId,
        publisherId: pubId,
        categoryId: catId,
        shelfId: shelfId,
        stockTotal: 3
      });
    bookId1 = bRes1.body.data.id;

    const bRes2 = await request(app)
      .post('/api/v1/books')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        isbn: '978-1449331818',
        title: 'Learning JavaScript Design Patterns',
        authorId: authId,
        publisherId: pubId,
        categoryId: catId,
        shelfId: shelfId,
        stockTotal: 1
      });
    bookId2 = bRes2.body.data.id;
  });

  afterAll(async () => {
    await new Promise((resolve) => db.close(resolve));
  });

  test('POST /api/v1/borrowings - Success', async () => {
    const res = await request(app)
      .post('/api/v1/borrowings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        memberId,
        books: [
          { bookId: bookId1, quantity: 1 },
          { bookId: bookId2, quantity: 1 }
        ],
        notes: 'Final assignment reference'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.transactionCode).toBeDefined();
    expect(res.body.data.status).toBe('BORROWED');
    transactionId = res.body.data.transactionId;

    // Check stock reduced
    const bookCheck = await request(app)
      .get(`/api/v1/books/${bookId2}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(bookCheck.body.data.stockAvailable).toBe(0); // initially 1, borrowed 1, should be 0
  });

  test('POST /api/v1/borrowings - Insufficient Stock Block', async () => {
    // bookId2 has stockAvailable = 0 now
    const res = await request(app)
      .post('/api/v1/borrowings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        memberId,
        books: [
          { bookId: bookId2, quantity: 1 }
        ]
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain('sufficient stock');
  });

  test('POST /api/v1/returns - Success', async () => {
    const res = await request(app)
      .post('/api/v1/returns')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        transactionId,
        notes: 'Returned on time'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.lateDays).toBe(0);
    expect(res.body.data.fineAmount).toBe(0);

    // Check stock restored
    const bookCheck = await request(app)
      .get(`/api/v1/books/${bookId2}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(bookCheck.body.data.stockAvailable).toBe(1); // restored to 1!
  });
});
