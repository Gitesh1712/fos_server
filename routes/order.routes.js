const express = require('express');
const router = express?.Router();
const orderController = require('../controllers/order.controller');
const { authenticateToken, checkPermission } = require('../middleware/auth');
const { orderValidation } = require('../middleware/validator');

router?.get('/', authenticateToken, orderController?.getAllOrders);
router?.get('/:id', authenticateToken, orderController?.getOrderById);
router?.post('/', authenticateToken, checkPermission('CREATE_ORDER'), orderValidation, orderController?.createOrder);
router?.put('/:id/status', authenticateToken, orderController?.updateOrderStatus);
router?.delete('/:id', authenticateToken, checkPermission('CANCEL_ORDER'), orderController?.cancelOrder);

module.exports = router;