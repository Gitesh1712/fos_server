const express = require('express');
const router = express?.Router();
const paymentController = require('../controllers/payment.controller');
const { authenticateToken } = require('../middleware/auth');

router?.get('/methods', authenticateToken, paymentController?.getPaymentMethods);
router?.get('/order/:orderId', authenticateToken, paymentController?.getPaymentByOrder);
router?.post('/', authenticateToken, paymentController?.createPayment);

module.exports = router;