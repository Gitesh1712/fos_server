const express = require('express');
const router = express?.Router();
const roleController = require('../controllers/role.controller');
const { authenticateToken, checkRole } = require('../middleware/auth');

router?.get('/', authenticateToken, roleController?.getAllRoles);
router?.get('/:id/permissions', authenticateToken, roleController?.getRolePermissions);
router?.post('/:roleId/permissions/:permissionId', authenticateToken, checkRole(['ADMIN']), roleController?.assignPermission);
router?.delete('/:roleId/permissions/:permissionId', authenticateToken, checkRole(['ADMIN']), roleController?.removePermission);

module.exports = router;