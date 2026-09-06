const express = require('express');
const router = express.Router();
const SettingController = require('../controllers/SettingController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRole('LIBRARIAN'));

router.get('/', SettingController.get);
router.put('/', SettingController.update);

module.exports = router;
