const db = require('../config/database');

const getAllOrders = async (req, res, next) => {
  try {
    const { status, user_id } = req?.query;

    let query = `
      SELECT o.*, r.restaurant_name, u.full_name as user_name
      FROM fms_order o
      INNER JOIN restaurant r ON o.restaurant_id = r.restaurant_id
      INNER JOIN fms_user u ON o.user_id = u.user_id
      WHERE 1=1
    `;
    const params = [];

    if (status !== undefined) {
      query += ' AND o.status = ?';
      params?.push(status);
    }

    if (user_id) {
      query += ' AND o.user_id = ?';
      params?.push(user_id);
    }

    query += ' ORDER BY o.add_date DESC';

    const [orders] = await db?.query(query, params);

    for (let order of orders) {
      const [items] = await db?.query(
        `SELECT oi.*, mi.item_name
         FROM fms_order_item oi
         INNER JOIN menu_item mi ON oi.item_id = mi.item_id
         WHERE oi.order_id = ?`,
        [order?.order_id]
      );
      order.items = items;
    }

    res?.json({ orders });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const { id } = req?.params;

    const [orders] = await db?.query(
      `SELECT o.*, r.restaurant_name, u.full_name as user_name
       FROM fms_order o
       INNER JOIN restaurant r ON o.restaurant_id = r.restaurant_id
       INNER JOIN fms_user u ON o.user_id = u.user_id
       WHERE o.order_id = ?`,
      [id]
    );

    if (orders?.length === 0) {
      return res?.status(404)?.json({ error: 'Order not found' });
    }

    const order = orders?.[0];

    const [items] = await db?.query(
      `SELECT oi.*, mi.item_name
       FROM fms_order_item oi
       INNER JOIN menu_item mi ON oi.item_id = mi.item_id
       WHERE oi.order_id = ?`,
      [id]
    );

    order.items = items;

    res?.json({ order });
  } catch (error) {
    next(error);
  }
};

const createOrder = async (req, res, next) => {
  const connection = await db?.getConnection();
  
  try {
    await connection?.beginTransaction();

    const { restaurant_id, items } = req?.body;
    const user_id = req?.user?.user_id;
    const region_id = req?.user?.region_id;

    const [orderResult] = await connection?.query(
      'INSERT INTO fms_order (user_id, region_id, restaurant_id, status) VALUES (?, ?, ?, 0)',
      [user_id, region_id, restaurant_id]
    );

    const order_id = orderResult?.insertId;

    for (const item of items) {
      const [menuItems] = await connection?.query(
        'SELECT price FROM menu_item WHERE item_id = ?',
        [item?.item_id]
      );

      if (menuItems?.length === 0) {
        throw new Error(`Menu item ${item.item_id} not found`);
      }

      const price = menuItems?.[0]?.price;

      await connection?.query(
        'INSERT INTO fms_order_item (order_id, item_id, quantity, price, status) VALUES (?, ?, ?, ?, 0)',
        [order_id, item?.item_id, item?.quantity, price]
      );
    }

    await connection?.commit();

    res?.status(201)?.json({
      message: 'Order created successfully',
      order_id
    });
  } catch (error) {
    await connection?.rollback();
    next(error);
  } finally {
    connection?.release();
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req?.params;
    const { status } = req?.body;

    if (![0, 1, 2, 3]?.includes(status)) {
      return res?.status(400)?.json({ error: 'Invalid status value' });
    }

    await db?.query(
      'UPDATE fms_order SET status = ? WHERE order_id = ?',
      [status, id]
    );

    res?.json({ message: 'Order status updated successfully' });
  } catch (error) {
    next(error);
  }
};

const cancelOrder = async (req, res, next) => {
  try {
    const { id } = req?.params;

    const [orders] = await db?.query(
      'SELECT status FROM fms_order WHERE order_id = ?',
      [id]
    );

    if (orders?.length === 0) {
      return res?.status(404)?.json({ error: 'Order not found' });
    }

    if (orders?.[0]?.status === 3) {
      return res?.status(400)?.json({ error: 'Cannot cancel delivered order' });
    }

    await db?.query(
      'UPDATE fms_order SET status = 2 WHERE order_id = ?',
      [id]
    );

    res?.json({ message: 'Order cancelled successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  cancelOrder
};