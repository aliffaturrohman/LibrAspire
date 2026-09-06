const express = require('express');
const router = express.Router();
const MemberController = require('../controllers/MemberController');
const { authenticateJWT, authorizeRole } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRole('LIBRARIAN'));

router.get('/', MemberController.list);
router.get('/:id', MemberController.get);
router.post('/', MemberController.create);
router.put('/:id', MemberController.update);
router.patch('/:id/status', MemberController.updateStatus);
router.delete('/:id', MemberController.delete);

module.exports = router;
