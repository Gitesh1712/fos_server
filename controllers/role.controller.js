const db = require('../config/database');

const getAllRoles = async (req, res, next) => {
  try {
    const [roles] = await db?.query(
      'SELECT * FROM roles ORDER BY role_name ASC'
    );

    res?.json({ roles });
  } catch (error) {
    next(error);
  }
};

const getRolePermissions = async (req, res, next) => {
  try {
    const { id } = req?.params;

    const [permissions] = await db?.query(
      `SELECT p.permission_id, p.permission_name
       FROM permission p
       INNER JOIN role_permission rp ON p.permission_id = rp.permission_id
       WHERE rp.role_id = ?`,
      [id]
    );

    res?.json({ permissions });
  } catch (error) {
    next(error);
  }
};

const assignPermission = async (req, res, next) => {
  try {
    const { roleId, permissionId } = req?.params;

    await db?.query(
      'INSERT INTO role_permission (role_id, permission_id) VALUES (?, ?)',
      [roleId, permissionId]
    );

    res?.status(201)?.json({ message: 'Permission assigned successfully' });
  } catch (error) {
    if (error?.code === 'ER_DUP_ENTRY') {
      return res?.status(409)?.json({ error: 'Permission already assigned to this role' });
    }
    next(error);
  }
};

const removePermission = async (req, res, next) => {
  try {
    const { roleId, permissionId } = req?.params;

    await db?.query(
      'DELETE FROM role_permission WHERE role_id = ? AND permission_id = ?',
      [roleId, permissionId]
    );

    res?.json({ message: 'Permission removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRoles,
  getRolePermissions,
  assignPermission,
  removePermission
};