const express = require('express');
const router = express?.Router();
const menuController = require('../controllers/menu.controller');
const { authenticateToken } = require('../middleware/auth');
const { menuItemValidation } = require('../middleware/validator');

router?.get('/restaurant/:restaurantId', authenticateToken, menuController?.getMenuByRestaurant);
router?.get('/:id', authenticateToken, menuController?.getMenuItemById);
router?.post('/', authenticateToken, menuItemValidation, menuController?.createMenuItem);
router?.put('/:id', authenticateToken, menuController?.updateMenuItem);
router?.delete('/:id', authenticateToken, menuController?.deleteMenuItem);

module.exports = router;