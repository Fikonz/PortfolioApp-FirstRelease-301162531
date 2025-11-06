const express = require('express');
const ctrl = require('../controllers/contactController');
const { verifyToken, requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/', verifyToken, requireRole('admin'), ctrl.getAll);
router.post('/', ctrl.create);
router.delete('/:id', verifyToken, requireRole('admin'), ctrl.remove);

module.exports = router;
