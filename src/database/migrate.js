const bcrypt = require('bcrypt');
const { exec, run } = require('../config/db');

async function migrate() {
  console.log('Starting migrations...');

  // Enable foreign keys
  await exec('PRAGMA foreign_keys = OFF;'); // Turn off temporarily to drop tables

  // Drop tables
  console.log('Dropping existing tables...');
  await exec('DROP TABLE IF EXISTS audit_logs;');
  await exec('DROP TABLE IF EXISTS notifications;');
  await exec('DROP TABLE IF EXISTS returns;');
  await exec('DROP TABLE IF EXISTS borrow_items;');
  await exec('DROP TABLE IF EXISTS borrow_transactions;');
  await exec('DROP TABLE IF EXISTS books;');
  await exec('DROP TABLE IF EXISTS shelves;');
  await exec('DROP TABLE IF EXISTS categories;');
  await exec('DROP TABLE IF EXISTS publishers;');
  await exec('DROP TABLE IF EXISTS authors;');
  await exec('DROP TABLE IF EXISTS members;');
  await exec('DROP TABLE IF EXISTS users;');
  await exec('DROP TABLE IF EXISTS roles;');
  await exec('DROP TABLE IF EXISTS settings;');

  // Drop views
  console.log('Dropping existing views...');
  await exec('DROP VIEW IF EXISTS vw_available_books;');
  await exec('DROP VIEW IF EXISTS vw_active_borrowing;');
  await exec('DROP VIEW IF EXISTS vw_overdue_books;');
  await exec('DROP VIEW IF EXISTS vw_book_statistics;');

  // Drop triggers
  console.log('Dropping existing triggers...');
  await exec('DROP TRIGGER IF EXISTS trg_reduce_book_stock;');
  await exec('DROP TRIGGER IF EXISTS trg_restore_book_stock;');
  await exec('DROP TRIGGER IF EXISTS trg_prevent_negative_stock;');
  await exec('DROP TRIGGER IF EXISTS trg_validate_stock;');

  await exec('PRAGMA foreign_keys = ON;'); // Turn back on

  console.log('Creating tables...');

  // 1. roles
  await exec(`
    CREATE TABLE roles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      description TEXT,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 2. users
  await exec(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role_id INTEGER NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1 CHECK(is_active IN (0,1)),
      last_login_at DATETIME,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(role_id) REFERENCES roles(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 3. members
  await exec(`
    CREATE TABLE members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL UNIQUE,
      member_number TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      phone TEXT,
      address TEXT,
      join_date DATE NOT NULL,
      status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK(status IN ('ACTIVE','SUSPENDED','INACTIVE')),
      deleted_at DATETIME,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 4. authors
  await exec(`
    CREATE TABLE authors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      biography TEXT,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 5. publishers
  await exec(`
    CREATE TABLE publishers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      address TEXT,
      phone TEXT,
      website TEXT,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 6. categories
  await exec(`
    CREATE TABLE categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      description TEXT,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 7. shelves
  await exec(`
    CREATE TABLE shelves (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      location TEXT,
      description TEXT,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 8. books
  await exec(`
    CREATE TABLE books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      isbn TEXT UNIQUE,
      title TEXT NOT NULL,
      author_id INTEGER NOT NULL,
      publisher_id INTEGER NOT NULL,
      category_id INTEGER NOT NULL,
      shelf_id INTEGER NOT NULL,
      publish_year INTEGER,
      stock_total INTEGER NOT NULL DEFAULT 1 CHECK(stock_total >= 0),
      stock_available INTEGER NOT NULL DEFAULT 1 CHECK(stock_available >= 0),
      cover_image TEXT,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK(status IN ('AVAILABLE','UNAVAILABLE','ARCHIVED')),
      deleted_at DATETIME,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(author_id) REFERENCES authors(id) ON DELETE RESTRICT ON UPDATE CASCADE,
      FOREIGN KEY(publisher_id) REFERENCES publishers(id) ON DELETE RESTRICT ON UPDATE CASCADE,
      FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE RESTRICT ON UPDATE CASCADE,
      FOREIGN KEY(shelf_id) REFERENCES shelves(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 9. borrow_transactions
  await exec(`
    CREATE TABLE borrow_transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transaction_code TEXT NOT NULL UNIQUE,
      member_id INTEGER NOT NULL,
      borrow_date DATE NOT NULL,
      due_date DATE NOT NULL,
      status TEXT NOT NULL DEFAULT 'BORROWED' CHECK(status IN ('BORROWED','RETURNED','OVERDUE','CANCELLED')),
      notes TEXT,
      created_by INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(member_id) REFERENCES members(id) ON DELETE RESTRICT ON UPDATE CASCADE,
      FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 10. borrow_items
  await exec(`
    CREATE TABLE borrow_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transaction_id INTEGER NOT NULL,
      book_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1 CHECK(quantity > 0),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(transaction_id) REFERENCES borrow_transactions(id) ON DELETE CASCADE ON UPDATE CASCADE,
      FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 11. returns
  await exec(`
    CREATE TABLE returns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transaction_id INTEGER NOT NULL UNIQUE,
      returned_by INTEGER NOT NULL,
      return_date DATE NOT NULL,
      late_days INTEGER DEFAULT 0 CHECK(late_days >= 0),
      fine_amount REAL DEFAULT 0 CHECK(fine_amount >= 0),
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(transaction_id) REFERENCES borrow_transactions(id) ON DELETE RESTRICT ON UPDATE CASCADE,
      FOREIGN KEY(returned_by) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 12. notifications
  await exec(`
    CREATE TABLE notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'INFO' CHECK(type IN ('INFO','SUCCESS','WARNING','ERROR')),
      is_read INTEGER DEFAULT 0 CHECK(is_read IN (0,1)),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
    );
  `);

  // 13. audit_logs
  await exec(`
    CREATE TABLE audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      module TEXT NOT NULL,
      action TEXT NOT NULL,
      object_id INTEGER,
      description TEXT,
      ip_address TEXT,
      user_agent TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  // 14. settings
  await exec(`
    CREATE TABLE settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      setting_key TEXT NOT NULL UNIQUE,
      setting_value TEXT,
      description TEXT,
      updated_by INTEGER,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(updated_by) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);

  console.log('Creating indexes...');
  await exec('CREATE UNIQUE INDEX idx_users_email ON users(email);');
  await exec('CREATE INDEX idx_users_role ON users(role_id);');
  await exec('CREATE INDEX idx_members_number ON members(member_number);');
  await exec('CREATE INDEX idx_members_name ON members(full_name);');
  await exec('CREATE INDEX idx_authors_name ON authors(name);');
  await exec('CREATE INDEX idx_categories_name ON categories(name);');
  await exec('CREATE INDEX idx_shelves_code ON shelves(code);');
  await exec('CREATE INDEX idx_books_title ON books(title);');
  await exec('CREATE INDEX idx_books_isbn ON books(isbn);');
  await exec('CREATE INDEX idx_books_author ON books(author_id);');
  await exec('CREATE INDEX idx_books_category ON books(category_id);');
  await exec('CREATE INDEX idx_books_publisher ON books(publisher_id);');
  await exec('CREATE INDEX idx_books_shelf ON books(shelf_id);');
  await exec('CREATE INDEX idx_books_status ON books(status);');
  await exec('CREATE INDEX idx_bt_member ON borrow_transactions(member_id);');
  await exec('CREATE INDEX idx_bt_status ON borrow_transactions(status);');
  await exec('CREATE INDEX idx_bt_due_date ON borrow_transactions(due_date);');
  await exec('CREATE INDEX idx_bi_transaction ON borrow_items(transaction_id);');
  await exec('CREATE INDEX idx_bi_book ON borrow_items(book_id);');
  await exec('CREATE INDEX idx_audit_user ON audit_logs(user_id);');
  await exec('CREATE INDEX idx_audit_module ON audit_logs(module);');
  await exec('CREATE INDEX idx_audit_created ON audit_logs(created_at);');
  
  // Composite Indexes from optimization schema
  await exec('CREATE INDEX idx_borrow_member_status ON borrow_transactions(member_id, status);');
  await exec('CREATE INDEX idx_report_date ON borrow_transactions(borrow_date, status);');
  await exec('CREATE INDEX idx_notification_user ON notifications(user_id, is_read);');
  await exec('CREATE INDEX idx_audit_module_date ON audit_logs(module, created_at);');

  console.log('Creating database triggers...');
  
  // Trigger: Reduce Stock After Borrow
  await exec(`
    CREATE TRIGGER trg_reduce_book_stock
    AFTER INSERT ON borrow_items
    BEGIN
      UPDATE books
      SET stock_available = stock_available - NEW.quantity
      WHERE id = NEW.book_id;
    END;
  `);

  // Trigger: Restore Stock After Return
  await exec(`
    CREATE TRIGGER trg_restore_book_stock
    AFTER INSERT ON returns
    BEGIN
      UPDATE books
      SET stock_available = stock_available + (
        SELECT quantity
        FROM borrow_items
        WHERE borrow_items.transaction_id = NEW.transaction_id AND borrow_items.book_id = books.id
      )
      WHERE id IN (
        SELECT book_id
        FROM borrow_items
        WHERE transaction_id = NEW.transaction_id
      );
      
      UPDATE borrow_transactions
      SET status = 'RETURNED'
      WHERE id = NEW.transaction_id;
    END;
  `);

  // Trigger: Prevent Negative Stock
  await exec(`
    CREATE TRIGGER trg_prevent_negative_stock
    BEFORE UPDATE ON books
    WHEN NEW.stock_available < 0
    BEGIN
      SELECT RAISE(ABORT, 'Stock cannot be negative');
    END;
  `);

  // Trigger: Validate Stock
  await exec(`
    CREATE TRIGGER trg_validate_stock
    BEFORE INSERT ON borrow_items
    WHEN (SELECT stock_available FROM books WHERE id = NEW.book_id) < NEW.quantity
    BEGIN
      SELECT RAISE(ABORT, 'Insufficient stock');
    END;
  `);

  console.log('Creating views...');
  
  await exec(`
    CREATE VIEW vw_available_books AS
    SELECT b.id, b.title, b.isbn, a.name AS author, c.name AS category, p.name AS publisher, s.code AS shelf, b.stock_available
    FROM books b
    JOIN authors a ON a.id = b.author_id
    JOIN publishers p ON p.id = b.publisher_id
    JOIN categories c ON c.id = b.category_id
    JOIN shelves s ON s.id = b.shelf_id
    WHERE b.status = 'AVAILABLE' AND b.stock_available > 0;
  `);

  await exec(`
    CREATE VIEW vw_active_borrowing AS
    SELECT bt.transaction_code, m.member_number, m.full_name, bt.borrow_date, bt.due_date, bt.status
    FROM borrow_transactions bt
    JOIN members m ON bt.member_id = m.id
    WHERE bt.status = 'BORROWED';
  `);

  await exec(`
    CREATE VIEW vw_overdue_books AS
    SELECT bt.transaction_code, m.full_name, bt.borrow_date, bt.due_date,
           CAST(JULIANDAY('now') - JULIANDAY(bt.due_date) AS INTEGER) AS overdue_days
    FROM borrow_transactions bt
    JOIN members m ON bt.member_id = m.id
    WHERE bt.status = 'BORROWED' AND DATE(bt.due_date) < DATE('now');
  `);

  await exec(`
    CREATE VIEW vw_book_statistics AS
    SELECT category_id, COUNT(*) AS total_books, SUM(stock_total) AS total_stock, SUM(stock_available) AS available_stock
    FROM books
    GROUP BY category_id;
  `);

  console.log('Seeding initial data...');
  
  // Seed Roles
  await run("INSERT INTO roles (name, description) VALUES ('MEMBER', 'Library Member');");
  const memberRoleId = 1; // ID 1 is MEMBER
  
  await run("INSERT INTO roles (name, description) VALUES ('LIBRARIAN', 'Library Administrator');");
  const adminRoleId = 2; // ID 2 is LIBRARIAN

  // Hash password
  const saltRounds = 10;
  const hash = await bcrypt.hash('Password123', saltRounds);

  // Seed Users
  const adminUser = await run(
    "INSERT INTO users (role_id, email, password_hash) VALUES (?, 'admin@library.com', ?);",
    [adminRoleId, hash]
  );
  
  const memberUser = await run(
    "INSERT INTO users (role_id, email, password_hash) VALUES (?, 'member@example.com', ?);",
    [memberRoleId, hash]
  );

  // Seed Member Profile for member user
  await run(
    "INSERT INTO members (user_id, member_number, full_name, phone, address, join_date, status) VALUES (?, 'MEM-0001', 'Budi Santoso', '08123456789', 'Jakarta', DATE('now'), 'ACTIVE');",
    [memberUser.lastID]
  );

  // Seed Categories
  await run("INSERT INTO categories (name, description) VALUES ('Computer Science', 'Technical programming and hardware books');");
  await run("INSERT INTO categories (name, description) VALUES ('Programming', 'Software development and logic books');");
  await run("INSERT INTO categories (name, description) VALUES ('Database', 'Relational database designs and query tuning');");
  await run("INSERT INTO categories (name, description) VALUES ('Networking', 'Computer networking and systems security');");
  await run("INSERT INTO categories (name, description) VALUES ('Artificial Intelligence', 'Machine learning and deep neural networks');");
  await run("INSERT INTO categories (name, description) VALUES ('Mathematics', 'Algorithmic logic and data metrics');");
  await run("INSERT INTO categories (name, description) VALUES ('History', 'Historical research and world history');");
  await run("INSERT INTO categories (name, description) VALUES ('Literature', 'Novels and classic stories');");

  // Seed Shelves
  await run("INSERT INTO shelves (code, name, location, description) VALUES ('A1', 'Computer', 'Floor 1', 'Main Hall');");
  await run("INSERT INTO shelves (code, name, location, description) VALUES ('A2', 'Programming', 'Floor 1', 'East Wing');");
  await run("INSERT INTO shelves (code, name, location, description) VALUES ('B1', 'Database', 'Floor 2', 'West Wing');");
  await run("INSERT INTO shelves (code, name, location, description) VALUES ('B2', 'Networking', 'Floor 2', 'Annex A');");
  await run("INSERT INTO shelves (code, name, location, description) VALUES ('C1', 'General', 'Floor 3', 'Central Hall');");

  // Seed Settings
  await run("INSERT INTO settings (setting_key, setting_value, description, updated_by) VALUES ('library_name', 'LibrAspire', 'System Title', ?);", [adminUser.lastID]);
  await run("INSERT INTO settings (setting_key, setting_value, description, updated_by) VALUES ('max_borrow', '5', 'Max books allowed per member', ?);", [adminUser.lastID]);
  await run("INSERT INTO settings (setting_key, setting_value, description, updated_by) VALUES ('borrow_duration', '7', 'Loan duration in days', ?);", [adminUser.lastID]);
  await run("INSERT INTO settings (setting_key, setting_value, description, updated_by) VALUES ('fine_per_day', '5000', 'Daily fine rate in IDR', ?);", [adminUser.lastID]);
  await run("INSERT INTO settings (setting_key, setting_value, description, updated_by) VALUES ('timezone', 'Asia/Jakarta', 'System Timezone', ?);", [adminUser.lastID]);

  // Seed Authors
  console.log('Seeding Authors...');
  const authorIds = {};
  const authorsList = [
    { key: 'Norman', name: 'Don Norman', bio: 'Author and design expert' },
    { key: 'Martin', name: 'Robert C. Martin', bio: 'Uncle Bob, software craftsmanship legend' },
    { key: 'Cormen', name: 'Thomas H. Cormen', bio: 'Co-author of Introduction to Algorithms' },
    { key: 'Herbert', name: 'Frank Herbert', bio: 'Science fiction icon, author of Dune' },
    { key: 'Thomas', name: 'David Thomas', bio: 'Pragmatic Programmer author' },
    { key: 'Simpson', name: 'Kyle Simpson', bio: 'Author of You Don\'t Know JS series' },
    { key: 'Fowler', name: 'Martin Fowler', bio: 'Refactoring and software design expert' },
    { key: 'Aho', name: 'Alfred V. Aho', bio: 'Turing Award winner, compiler expert' },
    { key: 'Gamma', name: 'Erich Gamma', bio: 'Gang of Four design patterns author' },
    { key: 'Tolkien', name: 'J.R.R. Tolkien', bio: 'Author of Lord of the Rings and The Hobbit' }
  ];
  for (const a of authorsList) {
    const res = await run("INSERT INTO authors (name, biography) VALUES (?, ?);", [a.name, a.bio]);
    authorIds[a.key] = res.lastID;
  }

  // Seed Publishers
  console.log('Seeding Publishers...');
  const publisherIds = {};
  const publishersList = [
    { key: 'Basic', name: 'Basic Books' },
    { key: 'Prentice', name: 'Prentice Hall' },
    { key: 'MIT', name: 'MIT Press' },
    { key: 'Chilton', name: 'Chilton Books' },
    { key: 'Addison', name: 'Addison-Wesley' },
    { key: 'OReilly', name: 'O\'Reilly Media' },
    { key: 'Pearson', name: 'Pearson' },
    { key: 'Harper', name: 'HarperCollins' }
  ];
  for (const p of publishersList) {
    const res = await run("INSERT INTO publishers (name) VALUES (?);", [p.name]);
    publisherIds[p.key] = res.lastID;
  }

  // Seed Books
  console.log('Seeding Books...');
  const booksList = [
    {
      isbn: '9780465050659',
      title: 'The Design of Everyday Things',
      authorKey: 'Norman',
      publisherKey: 'Basic',
      categoryId: 1, // Computer Science
      shelfId: 5, // General
      publishYear: 2013,
      stock: 5,
      cover: 'https://covers.openlibrary.org/b/isbn/9780465050659-L.jpg',
      desc: 'Even the smartest among us can feel inept as we try to figure out which key opens the door, which control turns on the stove, or whether to push, pull, or slide a door. The fault, argues this ingenious-even liberating-book, lies not in ourselves, but in product design that ignores the needs of users and the principles of cognitive psychology.'
    },
    {
      isbn: '9780132350884',
      title: 'Clean Code',
      authorKey: 'Martin',
      publisherKey: 'Prentice',
      categoryId: 2, // Programming
      shelfId: 2, // Programming shelf
      publishYear: 2008,
      stock: 5,
      cover: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg',
      desc: 'Even bad code can function. But if code isn\'t clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. But it doesn\'t have to be that way. Noted software expert Robert C. Martin presents a revolutionary paradigm with Clean Code.'
    },
    {
      isbn: '9780262033848',
      title: 'Introduction to Algorithms',
      authorKey: 'Cormen',
      publisherKey: 'MIT',
      categoryId: 1, // Computer Science
      shelfId: 1, // Computer shelf
      publishYear: 2009,
      stock: 3,
      cover: 'https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg',
      desc: 'A comprehensive update of the leading algorithms text, with new material on matchings in bipartite graphs, online algorithms, machine learning, and other topics. Some books on algorithms are rigorous but incomplete; others cover masses of material but lack rigor. Introduction to Algorithms uniquely combines rigor and comprehensiveness.'
    },
    {
      isbn: '9780441172719',
      title: 'Dune',
      authorKey: 'Herbert',
      publisherKey: 'Chilton',
      categoryId: 8, // Literature
      shelfId: 5, // General shelf
      publishYear: 1965,
      stock: 4,
      cover: 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg',
      desc: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the \'spice\' melange, a drug capable of extending life and enhancing consciousness. Coveted across the known universe, melange is a prize worth killing for...'
    },
    {
      isbn: '9780135957059',
      title: 'The Pragmatic Programmer',
      authorKey: 'Thomas',
      publisherKey: 'Addison',
      categoryId: 2, // Programming
      shelfId: 2, // Programming shelf
      publishYear: 2019,
      stock: 6,
      cover: 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg',
      desc: 'One of the most significant books on software development. The Pragmatic Programmer illustrates the best approaches and major pitfalls of many different aspects of software development. Whether you\'re a new coder or an experienced programmer, you\'ll come away with fresh insights.'
    },
    {
      isbn: '9781944823153',
      title: 'You Don\'t Know JS Yet',
      authorKey: 'Simpson',
      publisherKey: 'OReilly',
      categoryId: 2, // Programming
      shelfId: 2, // Programming shelf
      publishYear: 2020,
      stock: 5,
      cover: 'https://covers.openlibrary.org/b/isbn/9781944823153-L.jpg',
      desc: 'An in-depth exploration of core Javascript patterns. Regardless of your experience level, this book will clarify how compiler scopes, closures, object prototypes, and asynchronous execution really function under the hood.'
    },
    {
      isbn: '9780134757599',
      title: 'Refactoring',
      authorKey: 'Fowler',
      publisherKey: 'Addison',
      categoryId: 2, // Programming
      shelfId: 2, // Programming shelf
      publishYear: 2018,
      stock: 4,
      cover: 'https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg',
      desc: 'For more than twenty years, experienced programmers worldwide have relied on Martin Fowler\'s Refactoring to improve the design of existing code and to maintain software usability.'
    },
    {
      isbn: '9780321486813',
      title: 'Compilers: Principles, Techniques, and Tools',
      authorKey: 'Aho',
      publisherKey: 'Pearson',
      categoryId: 1, // Computer Science
      shelfId: 1, // Computer shelf
      publishYear: 2006,
      stock: 3,
      cover: 'https://covers.openlibrary.org/b/isbn/9780321486813-L.jpg',
      desc: 'Known to generations of students as the Dragon Book, this is the definitive introduction to compiler design and implementation techniques, parsing algorithms, and optimization passes.'
    },
    {
      isbn: '9780201633610',
      title: 'Design Patterns',
      authorKey: 'Gamma',
      publisherKey: 'Addison',
      categoryId: 2, // Programming
      shelfId: 2, // Programming shelf
      publishYear: 1994,
      stock: 4,
      cover: 'https://covers.openlibrary.org/b/isbn/9780201633610-L.jpg',
      desc: 'The Gang of Four book on design patterns. Captures twenty-three classic software design patterns and provides solutions to common programming problems.'
    },
    {
      isbn: '9780007440832',
      title: 'The Hobbit',
      authorKey: 'Tolkien',
      publisherKey: 'Harper',
      categoryId: 8, // Literature
      shelfId: 5, // General shelf
      publishYear: 2011,
      stock: 5,
      cover: 'https://covers.openlibrary.org/b/isbn/9780007440832-L.jpg',
      desc: 'Written for J.R.R. Tolkien\'s own children, The Hobbit met with instant critical acclaim when it was first published. It is a timeless classic that introduces Bilbo Baggins and the quest to reclaim the Lonely Mountain.'
    }
  ];

  for (const b of booksList) {
    const authorId = authorIds[b.authorKey];
    const publisherId = publisherIds[b.publisherKey];
    await run(
      `INSERT INTO books (isbn, title, author_id, publisher_id, category_id, shelf_id, publish_year, stock_total, stock_available, cover_image, description, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'AVAILABLE');`,
      [b.isbn, b.title, authorId, publisherId, b.categoryId, b.shelfId, b.publishYear, b.stock, b.stock, b.cover, b.desc]
    );
  }

  console.log('Seeding additional members...');
  const memberUser2 = await run(
    "INSERT INTO users (role_id, email, password_hash) VALUES (?, 'siti@example.com', ?);",
    [memberRoleId, hash]
  );
  await run(
    "INSERT INTO members (user_id, member_number, full_name, phone, address, join_date, status) VALUES (?, 'MEM-0002', 'Siti Aminah', '08129876543', 'Bandung', DATE('now'), 'ACTIVE');",
    [memberUser2.lastID]
  );

  const memberUser3 = await run(
    "INSERT INTO users (role_id, email, password_hash) VALUES (?, 'ahmad@example.com', ?);",
    [memberRoleId, hash]
  );
  await run(
    "INSERT INTO members (user_id, member_number, full_name, phone, address, join_date, status) VALUES (?, 'MEM-0003', 'Ahmad Fauzi', '08131112223', 'Surabaya', DATE('now'), 'ACTIVE');",
    [memberUser3.lastID]
  );

  console.log('Seeding transactions...');
  // 1. Transaction 1: Returned, no fine
  const t1 = await run(
    `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
     VALUES ('TRX-20260801-0001', 1, '2026-08-01', '2026-08-08', 'RETURNED', 'Returned in good condition', ?);`,
    [adminUser.lastID]
  );
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 2, 1);`, [t1.lastID]); // Clean Code
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 10, 1);`, [t1.lastID]); // The Hobbit
  await run(
    `INSERT INTO returns (transaction_id, returned_by, return_date, late_days, fine_amount, notes) 
     VALUES (?, ?, '2026-08-06', 0, 0, 'On time return');`,
    [t1.lastID, adminUser.lastID]
  );

  // 2. Transaction 2: Overdue
  const t2 = await run(
    `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
     VALUES ('TRX-20260810-0002', 2, '2026-08-10', '2026-08-17', 'OVERDUE', 'Please contact member', ?);`,
    [adminUser.lastID]
  );
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 1, 1);`, [t2.lastID]); // The Design of Everyday Things

  // 3. Transaction 3: Active / Borrowed
  const t3 = await run(
    `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
     VALUES ('TRX-20260818-0003', 3, '2026-08-18', '2026-08-25', 'BORROWED', '', ?);`,
    [adminUser.lastID]
  );
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 6, 1);`, [t3.lastID]); // You Don't Know JS

  // 4. Transaction 4: Returned with Fine
  const t4 = await run(
    `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
     VALUES ('TRX-20260805-0004', 1, '2026-08-05', '2026-08-12', 'RETURNED', 'Overdue return', ?);`,
    [adminUser.lastID]
  );
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 3, 1);`, [t4.lastID]); // Introduction to Algorithms
  await run(
    `INSERT INTO returns (transaction_id, returned_by, return_date, late_days, fine_amount, notes) 
     VALUES (?, ?, '2026-08-15', 3, 15000, '3 days late return');`,
    [t4.lastID, adminUser.lastID]
  );

  // 5. Active Borrowing for Budi (Overdue): Clean Code
  const t5 = await run(
    `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
     VALUES ('TRX-20260807-0005', 1, '2026-08-07', '2026-08-14', 'OVERDUE', 'Urgent assignment reference', ?);`,
    [adminUser.lastID]
  );
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 2, 1);`, [t5.lastID]);

  // 6. Active Borrowing for Budi (On time): The Design of Everyday Things
  const t6 = await run(
    `INSERT INTO borrow_transactions (transaction_code, member_id, borrow_date, due_date, status, notes, created_by) 
     VALUES ('TRX-20260816-0006', 1, '2026-08-16', '2026-08-23', 'BORROWED', '', ?);`,
    [adminUser.lastID]
  );
  await run(`INSERT INTO borrow_items (transaction_id, book_id, quantity) VALUES (?, 1, 1);`, [t6.lastID]);

  console.log('Migrations and seeding finished successfully.');
}

migrate().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
