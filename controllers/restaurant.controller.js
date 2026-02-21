const db = require('../config/database');

const getAllRestaurants = async (req, res, next) => {
  try {
    const { region_id } = req?.query;

    let query = `
      SELECT r.*, reg.region_name
      FROM restaurant r
      LEFT JOIN fms_region reg ON r.region_id = reg.region_id
      WHERE r.is_active = 1
    `;
    const params = [];

    if (region_id) {
      query += ' AND r.region_id = ?';
      params?.push(region_id);
    }

    query += ' ORDER BY r.rating DESC, r.restaurant_name ASC';

    const [restaurants] = await db?.query(query, params);

    res?.json({ restaurants });
  } catch (error) {
    next(error);
  }
};

const getRestaurantById = async (req, res, next) => {
  try {
    const { id } = req?.params;

    const [restaurants] = await db?.query(
      `SELECT r.*, reg.region_name
       FROM restaurant r
       LEFT JOIN fms_region reg ON r.region_id = reg.region_id
       WHERE r.restaurant_id = ?`,
      [id]
    );

    if (restaurants?.length === 0) {
      return res?.status(404)?.json({ error: 'Restaurant not found' });
    }

    res?.json({ restaurant: restaurants?.[0] });
  } catch (error) {
    next(error);
  }
};

const createRestaurant = async (req, res, next) => {
  try {
    const { restaurant_name, region_id, location, phone, email } = req?.body;

    const [result] = await db?.query(
      'INSERT INTO restaurant (restaurant_name, region_id, location, phone, email) VALUES (?, ?, ?, ?, ?)',
      [restaurant_name, region_id, location, phone, email]
    );

    res?.status(201)?.json({
      message: 'Restaurant created successfully',
      restaurant_id: result?.insertId
    });
  } catch (error) {
    next(error);
  }
};

const updateRestaurant = async (req, res, next) => {
  try {
    const { id } = req?.params;
    const { restaurant_name, location, phone, email, is_active } = req?.body;

    await db?.query(
      'UPDATE restaurant SET restaurant_name = ?, location = ?, phone = ?, email = ?, is_active = ? WHERE restaurant_id = ?',
      [restaurant_name, location, phone, email, is_active, id]
    );

    res?.json({ message: 'Restaurant updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteRestaurant = async (req, res, next) => {
  try {
    const { id } = req?.params;

    await db?.query('UPDATE restaurant SET is_active = 0 WHERE restaurant_id = ?', [id]);

    res?.json({ message: 'Restaurant deactivated successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant
};