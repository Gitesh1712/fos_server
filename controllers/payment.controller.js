const db = require('../config/database');

const getPaymentMethods = async (req, res, next) => {
  try {
    const [methods] = await db?.query(
      'SELECT * FROM payment_methods ORDER BY method_type ASC'
    );

    res?.json({ payment_methods: methods });
  } catch (error) {
    next(error);
  }
};

const getPaymentByOrder = async (req, res, next) => {
  try {
    const { orderId } = req?.params;

    const [payments] = await db?.query(
      `SELECT p.*, pm.method_type, pm.details
       FROM fms_payment p
       INNER JOIN payment_methods pm ON p.payment_method_id = pm.payment_method_id
       WHERE p.order_id = ?`,
      [orderId]
    );

    if (payments?.length === 0) {
      return res?.status(404)?.json({ error: 'Payment not found for this order' });
    }

    res?.json({ payment: payments?.[0] });
  } catch (error) {
    next(error);
  }
};

const createPayment = async (req, res, next) => {
  try {
    const { order_id, payment_method_id, amount } = req?.body;

    const [orders] = await db?.query(
      'SELECT status FROM fms_order WHERE order_id = ?',
      [order_id]
    );

    if (orders?.length === 0) {
      return res?.status(404)?.json({ error: 'Order not found' });
    }

    const [result] = await db?.query(
      'INSERT INTO fms_payment (order_id, payment_method_id, amount, payment_status) VALUES (?, ?, ?, 1)',
      [order_id, payment_method_id, amount]
    );

    await db?.query(
      'UPDATE fms_order SET status = 1 WHERE order_id = ?',
      [order_id]
    );

    res?.status(201)?.json({
      message: 'Payment processed successfully',
      payment_id: result?.insertId
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPaymentMethods,
  getPaymentByOrder,
  createPayment
};