const express = require('express');
const router = express.Router();
const ReturnController = require('../controllers/ReturnController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.post('/', authenticateJWT, authorizeRole('LIBRARIAN'), ReturnController.create);

module.exports = router;
