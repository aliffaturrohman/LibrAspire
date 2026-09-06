const express = require('express');
const router = express.Router();
const PublisherController = require('../controllers/PublisherController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.get('/', authenticateJWT, PublisherController.list);
router.get('/:id', authenticateJWT, PublisherController.get);
router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), PublisherController.create);
router.put('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), PublisherController.update);
router.delete('/:id', authenticateJWT, authorizeRole('LIBRARIAN'), PublisherController.delete);

module.exports = router;
