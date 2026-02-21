const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const crypto = require('crypto');

const login = async (req, res, next) => {
  try {
    const { email, password } = req?.body;

    const [users] = await db?.query(
      `SELECT u.user_id, u.full_name, u.email, u.password_md5, u.role_id, u.region_id, r.role_name
       FROM fms_user u
       INNER JOIN roles r ON u.role_id = r.role_id
       WHERE u.email = ?`,
      [email]
    );

    if (users?.length === 0) {
      return res?.status(401)?.json({ error: 'Invalid credentials' });
    }

    const user = users?.[0];
    const passwordMd5 = crypto?.createHash('md5')?.update(password)?.digest('hex');

    if (passwordMd5 !== user?.password_md5) {
      return res?.status(401)?.json({ error: 'Invalid credentials' });
    }

    const token = jwt?.sign(
      { userId: user?.user_id, email: user?.email, roleId: user?.role_id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res?.json({
      token,
      user: {
        user_id: user?.user_id,
        full_name: user?.full_name,
        email: user?.email,
        role_id: user?.role_id,
        role_name: user?.role_name,
        region_id: user?.region_id
      }
    });
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    const { full_name, email, password, role_id, region_id } = req?.body;

    const [existing] = await db?.query(
      'SELECT user_id FROM fms_user WHERE email = ?',
      [email]
    );

    if (existing?.length > 0) {
      return res?.status(409)?.json({ error: 'Email already registered' });
    }

    const passwordMd5 = crypto?.createHash('md5')?.update(password)?.digest('hex');

    const [result] = await db?.query(
      'INSERT INTO fms_user (full_name, email, password_md5, role_id, region_id) VALUES (?, ?, ?, ?, ?)',
      [full_name, email, passwordMd5, role_id, region_id || null]
    );

    res?.status(201)?.json({
      message: 'User registered successfully',
      user_id: result?.insertId
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  register
};