const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

describe('Master Entity CRUD API Endpoints', () => {
  let adminToken = '';
  let authorId = 0;
  let publisherId = 0;
  let categoryId = 0;
  let shelfId = 0;
  let bookId = 0;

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

  // Authors Tests
  test('POST /api/v1/authors - Success', async () => {
    const res = await request(app)
      .post('/api/v1/authors')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'William Shakespeare',
        biography: 'English playwright and poet'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    authorId = res.body.data.id;
  });

  test('POST /api/v1/authors - Duplicate Block', async () => {
    const res = await request(app)
      .post('/api/v1/authors')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'William Shakespeare'
      });

    expect(res.status).toBe(409);
    expect(res.body.errorCode).toBe('AUTHOR_ALREADY_EXISTS');
  });

  // Publishers Tests
  test('POST /api/v1/publishers - Success', async () => {
    const res = await request(app)
      .post('/api/v1/publishers')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Penguin Books',
        address: 'London, UK',
        phone: '12345',
        website: 'https://penguin.com'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    publisherId = res.body.data.id;
  });

  // Categories Tests
  test('POST /api/v1/categories - Success', async () => {
    const res = await request(app)
      .post('/api/v1/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Fiction',
        description: 'Fiction literature'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    categoryId = res.body.data.id;
  });

  // Shelves Tests
  test('POST /api/v1/shelves - Success', async () => {
    const res = await request(app)
      .post('/api/v1/shelves')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        code: 'A3',
        name: 'Row A Shelf 3',
        location: 'Floor 1',
        description: 'Standard storage'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    shelfId = res.body.data.id;
  });

  // Books Tests
  test('POST /api/v1/books - Success', async () => {
    const res = await request(app)
      .post('/api/v1/books')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        isbn: '978-0141395852',
        title: 'Hamlet',
        authorId: authorId,
        publisherId: publisherId,
        categoryId: categoryId,
        shelfId: shelfId,
        publishYear: 1603,
        stockTotal: 5,
        description: 'The Tragedy of Hamlet, Prince of Denmark'
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    bookId = res.body.data.id;
  });

  test('GET /api/v1/books - List and Filter', async () => {
    const res = await request(app)
      .get('/api/v1/books')
      .set('Authorization', `Bearer ${adminToken}`)
      .query({ search: 'Hamlet' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].title).toBe('Hamlet');
  });

  test('GET /api/v1/books/:id - Detail', async () => {
    const res = await request(app)
      .get(`/api/v1/books/${bookId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Hamlet');
    expect(res.body.data.authorName).toBe('William Shakespeare');
  });

  test('DELETE /api/v1/books/:id - Success (Soft Delete)', async () => {
    const deleteRes = await request(app)
      .delete(`/api/v1/books/${bookId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.success).toBe(true);

    const getRes = await request(app)
      .get(`/api/v1/books/${bookId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(getRes.status).toBe(404); // Should be not found since soft-deleted
  });
});
