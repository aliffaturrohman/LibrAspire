const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const { errorHandler } = require('./middleware/error');
const authRoutes = require('./routes/auth');
const authorRoutes = require('./routes/authors');
const publisherRoutes = require('./routes/publishers');
const categoryRoutes = require('./routes/categories');
const shelfRoutes = require('./routes/shelves');
const bookRoutes = require('./routes/books');
const memberRoutes = require('./routes/members');
const auditLogRoutes = require('./routes/auditLogs');
const borrowRoutes = require('./routes/borrowings');
const returnRoutes = require('./routes/returns');
const reportRoutes = require('./routes/reports');
const settingRoutes = require('./routes/settings');
const notificationRoutes = require('./routes/notifications');

const app = express();
const PORT = process.env.PORT || 3000;

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP in dev to allow loading external visual resources (fonts, images)
}));

// CORS Middleware
app.use(cors());

// Compression Middleware
app.use(compression());

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Rate Limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
    errorCode: 'TOO_MANY_REQUESTS'
  }
});
app.use('/api/', apiLimiter);

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/authors', authorRoutes);
app.use('/api/v1/publishers', publisherRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/shelves', shelfRoutes);
app.use('/api/v1/books', bookRoutes);
app.use('/api/v1/members', memberRoutes);
app.use('/api/v1/audit-logs', auditLogRoutes);
app.use('/api/v1/borrowings', borrowRoutes);
app.use('/api/v1/returns', returnRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/settings', settingRoutes);
app.use('/api/v1/notifications', notificationRoutes);

// Static Native Frontend serving
app.use(express.static(path.join(__dirname, '../public')));

// Fallback to index.html for undefined HTML routes
app.get('*', (req, res, next) => {
  if (req.accepts('html')) {
    res.sendFile(path.join(__dirname, '../public/index.html'));
  } else {
    next();
  }
});

// Global Error Handler
app.use(errorHandler);

// Start server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`LibrAspire running on http://localhost:${PORT}`);
  });
}

module.exports = app;
