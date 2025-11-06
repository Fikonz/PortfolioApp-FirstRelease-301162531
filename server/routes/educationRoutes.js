const express = require('express');
const ctrl = require('../controllers/educationController');
const { verifyToken, requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/', verifyToken, ctrl.getAll);
router.post('/', verifyToken, requireRole('admin'), ctrl.create);
router.put('/:id', verifyToken, requireRole('admin'), ctrl.update);
router.delete('/:id', verifyToken, requireRole('admin'), ctrl.remove);

module.exports = router;
