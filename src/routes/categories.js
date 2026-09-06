const express = require('express');
const router = express.Router();
const CategoryController = require('../controllers/CategoryController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateJWT, CategoryController.list);
router.get('/:id', authenticateJWT, CategoryController.get);
router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), CategoryController.create);
router.put('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), CategoryController.update);
router.delete('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), CategoryController.delete);

module.exports = router;
