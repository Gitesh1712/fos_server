const db = require('../config/database');

const getAllUsers = async (req, res, next) => {
  try {
    const [users] = await db?.query(
      `SELECT u.user_id, u.full_name, u.email, u.role_id, u.region_id, r.role_name, reg.region_name
       FROM fms_user u
       INNER JOIN roles r ON u.role_id = r.role_id
       LEFT JOIN fms_region reg ON u.region_id = reg.region_id
       ORDER BY u.add_date DESC`
    );

    res?.json({ users });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req?.params;

    if (req?.user?.role_id !== 1 && req?.user?.user_id !== parseInt(id)) {
      return res?.status(403)?.json({ error: 'Access denied' });
    }

    const [users] = await db?.query(
      `SELECT u.user_id, u.full_name, u.email, u.role_id, u.region_id, r.role_name, reg.region_name
       FROM fms_user u
       INNER JOIN roles r ON u.role_id = r.role_id
       LEFT JOIN fms_region reg ON u.region_id = reg.region_id
       WHERE u.user_id = ?`,
      [id]
    );

    if (users?.length === 0) {
      return res?.status(404)?.json({ error: 'User not found' });
    }

    res?.json({ user: users?.[0] });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req?.params;
    const { full_name, region_id } = req?.body;

    if (req?.user?.role_id !== 1 && req?.user?.user_id !== parseInt(id)) {
      return res?.status(403)?.json({ error: 'Access denied' });
    }

    await db?.query(
      'UPDATE fms_user SET full_name = ?, region_id = ? WHERE user_id = ?',
      [full_name, region_id, id]
    );

    res?.json({ message: 'User updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req?.params;

    await db?.query('DELETE FROM fms_user WHERE user_id = ?', [id]);

    res?.json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};