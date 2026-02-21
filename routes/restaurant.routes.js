const express = require('express');
const router = express?.Router();
const restaurantController = require('../controllers/restaurant.controller');
const { authenticateToken, checkPermission } = require('../middleware/auth');

router?.get('/', authenticateToken, checkPermission('VIEW_RESTAURANTS'), restaurantController?.getAllRestaurants);
router?.get('/:id', authenticateToken, restaurantController?.getRestaurantById);
router?.post('/', authenticateToken, restaurantController?.createRestaurant);
router?.put('/:id', authenticateToken, restaurantController?.updateRestaurant);
router?.delete('/:id', authenticateToken, restaurantController?.deleteRestaurant);

module.exports = router;