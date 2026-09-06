const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/NotificationController');
const { authenticateJWT } = require('../middleware/auth');

router.use(authenticateJWT);

router.get('/', NotificationController.list);
router.patch('/read-all', NotificationController.markAllAsRead);
router.get('/:id', NotificationController.get);
router.patch('/:id/read', NotificationController.markAsRead);

module.exports = router;
