const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/ReportController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRole('LIBRARIAN'));

router.get('/dashboard', ReportController.getDashboard);
router.get('/', ReportController.getReport);

module.exports = router;
