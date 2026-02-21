const express = require('express');
const router = express?.Router();
const userController = require('../controllers/user.controller');
const { authenticateToken, checkRole } = require('../middleware/auth');

router?.get('/', authenticateToken, checkRole(['ADMIN']), userController?.getAllUsers);
router?.get('/:id', authenticateToken, userController?.getUserById);
router?.put('/:id', authenticateToken, userController?.updateUser);
router?.delete('/:id', authenticateToken, checkRole(['ADMIN']), userController?.deleteUser);

module.exports = router;