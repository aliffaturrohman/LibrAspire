const express = require('express');
const router = express.Router();
const AuthorController = require('../controllers/AuthorController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateJWT, AuthorController.list);
router.get('/:id', authenticateJWT, AuthorController.get);
router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), AuthorController.create);
router.put('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), AuthorController.update);
router.delete('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), AuthorController.delete);

module.exports = router;
