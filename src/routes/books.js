const express = require('express');
const router = express.Router();
const BookController = require('../controllers/BookController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateJWT, BookController.list);
router.get('/:id', authenticateJWT, BookController.get);
router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), BookController.create);
router.put('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), BookController.update);
router.patch('/:id/status', authenticateJWT, authorizeRole('LIBRARIAN'), BookController.updateStatus);
router.delete('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), BookController.delete);

module.exports = router;
