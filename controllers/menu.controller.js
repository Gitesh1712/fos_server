const db = require('../config/database');

const getMenuByRestaurant = async (req, res, next) => {
  try {
    const { restaurantId } = req?.params;

    const [items] = await db?.query(
      `SELECT * FROM menu_item 
       WHERE restaurant_id = ? AND status = 1
       ORDER BY item_name ASC`,
      [restaurantId]
    );

    res?.json({ items });
  } catch (error) {
    next(error);
  }
};

const getMenuItemById = async (req, res, next) => {
  try {
    const { id } = req?.params;

    const [items] = await db?.query(
      'SELECT * FROM menu_item WHERE item_id = ?',
      [id]
    );

    if (items?.length === 0) {
      return res?.status(404)?.json({ error: 'Menu item not found' });
    }

    res?.json({ item: items?.[0] });
  } catch (error) {
    next(error);
  }
};

const createMenuItem = async (req, res, next) => {
  try {
    const { restaurant_id, item_name, price, item_photo_url } = req?.body;

    const [result] = await db?.query(
      'INSERT INTO menu_item (restaurant_id, item_name, price, item_photo_url) VALUES (?, ?, ?, ?)',
      [restaurant_id, item_name, price, item_photo_url || null]
    );

    res?.status(201)?.json({
      message: 'Menu item created successfully',
      item_id: result?.insertId
    });
  } catch (error) {
    next(error);
  }
};

const updateMenuItem = async (req, res, next) => {
  try {
    const { id } = req?.params;
    const { item_name, price, item_photo_url, status } = req?.body;

    await db?.query(
      'UPDATE menu_item SET item_name = ?, price = ?, item_photo_url = ?, status = ? WHERE item_id = ?',
      [item_name, price, item_photo_url, status, id]
    );

    res?.json({ message: 'Menu item updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteMenuItem = async (req, res, next) => {
  try {
    const { id } = req?.params;

    await db?.query('UPDATE menu_item SET status = 0 WHERE item_id = ?', [id]);

    res?.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMenuByRestaurant,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};