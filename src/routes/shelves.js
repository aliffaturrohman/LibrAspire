const express = require('express');
const router = express.Router();
const ShelfController = require('../controllers/ShelfController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateJWT, ShelfController.list);
router.get('/:id', authenticateJWT, ShelfController.get);
router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), ShelfController.create);
router.put('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), ShelfController.update);
router.delete('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), ShelfController.delete);

module.exports = router;
