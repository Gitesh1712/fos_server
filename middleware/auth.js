const jwt = require('jsonwebtoken');
const db = require('../config/database');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req?.headers?.['authorization'];
    const token = authHeader && authHeader?.split(' ')?.[1];

    if (!token) {
      return res?.status(401)?.json({ error: 'Access token required' });
    }

    const decoded = jwt?.verify(token, process.env.JWT_SECRET);
    
    const [users] = await db?.query(
      'SELECT user_id, full_name, email, role_id, region_id FROM fms_user WHERE user_id = ?',
      [decoded?.userId]
    );

    if (users?.length === 0) {
      return res?.status(401)?.json({ error: 'User not found' });
    }

    req.user = users?.[0];
    next();
  } catch (error) {
    if (error?.name === 'JsonWebTokenError') {
      return res?.status(403)?.json({ error: 'Invalid token' });
    }
    if (error?.name === 'TokenExpiredError') {
      return res?.status(403)?.json({ error: 'Token expired' });
    }
    return res?.status(500)?.json({ error: 'Authentication failed' });
  }
};

const checkPermission = (requiredPermission) => {
  return async (req, res, next) => {
    try {
      const [permissions] = await db?.query(
        `SELECT p.permission_name 
         FROM permission p
         INNER JOIN role_permission rp ON p.permission_id = rp.permission_id
         WHERE rp.role_id = ?`,
        [req?.user?.role_id]
      );

      const userPermissions = permissions?.map(p => p?.permission_name);
      
      if (!userPermissions?.includes(requiredPermission)) {
        return res?.status(403)?.json({ error: 'Insufficient permissions' });
      }

      next();
    } catch (error) {
      return res?.status(500)?.json({ error: 'Permission check failed' });
    }
  };
};

const checkRole = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const [roles] = await db?.query(
        'SELECT role_name FROM roles WHERE role_id = ?',
        [req?.user?.role_id]
      );

      if (roles?.length === 0 || !allowedRoles?.includes(roles?.[0]?.role_name)) {
        return res?.status(403)?.json({ error: 'Access denied for your role' });
      }

      next();
    } catch (error) {
      return res?.status(500)?.json({ error: 'Role check failed' });
    }
  };
};

module.exports = {
  authenticateToken,
  checkPermission,
  checkRole
};