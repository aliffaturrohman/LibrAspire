const express = require('express');
const router = express.Router();
const BorrowController = require('../controllers/BorrowController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateJWT, BorrowController.list);
router.get('/:id', authenticateJWT, BorrowController.get);
router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), BorrowController.create);

module.exports = router;
