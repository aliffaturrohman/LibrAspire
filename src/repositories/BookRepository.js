const { query, get, run } = require('../config/db');

class BookRepository {
  async getAll(filters = {}) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const offset = (page - 1) * limit;

    let sql = `
      SELECT b.id, b.isbn, b.title, b.publish_year as publishYear, b.stock_total as stockTotal, b.stock_available as stockAvailable, b.status, b.cover_image as coverImage, b.description,
             a.name as author, c.name as category, p.name as publisher, s.code as shelf
      FROM books b
      JOIN authors a ON b.author_id = a.id
      JOIN publishers p ON b.publisher_id = p.id
      JOIN categories c ON b.category_id = c.id
      JOIN shelves s ON b.shelf_id = s.id
      WHERE b.deleted_at IS NULL
    `;

    const params = [];

    if (filters.search) {
      sql += ' AND (b.title LIKE ? OR b.isbn LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    if (filters.categoryId) {
      sql += ' AND b.category_id = ?';
      params.push(filters.categoryId);
    }

    if (filters.authorId) {
      sql += ' AND b.author_id = ?';
      params.push(filters.authorId);
    }

    if (filters.publisherId) {
      sql += ' AND b.publisher_id = ?';
      params.push(filters.publisherId);
    }

    if (filters.shelfId) {
      sql += ' AND b.shelf_id = ?';
      params.push(filters.shelfId);
    }

    if (filters.status) {
      sql += ' AND b.status = ?';
      params.push(filters.status);
    }

    // Sorting
    const allowedSortFields = ['title', 'created_at', 'publish_year'];
    const sortField = allowedSortFields.includes(filters.sort) ? filters.sort : 'title';
    const order = filters.order === 'desc' ? 'DESC' : 'ASC';
    sql += ` ORDER BY b.${sortField} ${order}`;

    // Count query before limit & offset
    let countSql = `SELECT COUNT(*) as count FROM (${sql})`;
    const countRow = await get(countSql, params);
    const totalItems = countRow ? countRow.count : 0;

    // Pagination
    sql += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const items = await query(sql, params);

    return {
      items,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages: Math.ceil(totalItems / limit)
      }
    };
  }

  async getById(id) {
    return get(
      `SELECT b.id, b.isbn, b.title, b.publish_year as publishYear, b.stock_total as stockTotal, b.stock_available as stockAvailable, b.status, b.cover_image as coverImage, b.description,
              a.id as authorId, a.name as authorName, 
              p.id as publisherId, p.name as publisherName, 
              c.id as categoryId, c.name as categoryName, 
              s.id as shelfId, s.code as shelfCode
       FROM books b
       JOIN authors a ON b.author_id = a.id
       JOIN publishers p ON b.publisher_id = p.id
       JOIN categories c ON b.category_id = c.id
       JOIN shelves s ON b.shelf_id = s.id
       WHERE b.id = ? AND b.deleted_at IS NULL`,
      [id]
    );
  }

  async findByIsbn(isbn) {
    return get('SELECT * FROM books WHERE isbn = ? AND deleted_at IS NULL', [isbn]);
  }

  async create(data) {
    const { isbn, title, authorId, publisherId, categoryId, shelfId, publishYear, stockTotal, coverImage, description } = data;
    return run(
      `INSERT INTO books (isbn, title, author_id, publisher_id, category_id, shelf_id, publish_year, stock_total, stock_available, cover_image, description, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'AVAILABLE')`,
      [isbn, title, authorId, publisherId, categoryId, shelfId, publishYear, stockTotal, stockTotal, coverImage, description]
    );
  }

  async update(id, data) {
    const { isbn, title, authorId, publisherId, categoryId, shelfId, publishYear, stockTotal, coverImage, description, status } = data;
    
    // First retrieve current stocks to recalculate stock_available
    const current = await get('SELECT stock_total, stock_available FROM books WHERE id = ?', [id]);
    if (!current) throw new Error('Book not found');

    const borrowedCount = current.stock_total - current.stock_available;
    const newStockAvailable = stockTotal - borrowedCount;

    if (newStockAvailable < 0) {
      throw new Error('New total stock cannot be less than currently borrowed books');
    }

    return run(
      `UPDATE books 
       SET isbn = ?, title = ?, author_id = ?, publisher_id = ?, category_id = ?, shelf_id = ?, publish_year = ?, 
           stock_total = ?, stock_available = ?, cover_image = ?, description = ?, status = ?, updated_at = CURRENT_TIMESTAMP 
       WHERE id = ?`,
      [isbn, title, authorId, publisherId, categoryId, shelfId, publishYear, stockTotal, newStockAvailable, coverImage, description, status, id]
    );
  }

  async updateStatus(id, status) {
    return run(
      'UPDATE books SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );
  }

  async delete(id) {
    // Soft delete
    return run(
      'UPDATE books SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  }

  async getActiveBorrowedCount(id) {
    const row = await get(
      `SELECT COUNT(*) as count 
       FROM borrow_items bi
       JOIN borrow_transactions bt ON bi.transaction_id = bt.id
       WHERE bi.book_id = ? AND bt.status = 'BORROWED'`,
      [id]
    );
    return row ? row.count : 0;
  }
}

module.exports = new BookRepository();
