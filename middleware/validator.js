const { body, param, query, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors?.isEmpty()) {
    return res?.status(400)?.json({ errors: errors?.array() });
  }
  next();
};

const loginValidation = [
  body('email')?.isEmail()?.withMessage('Valid email is required'),
  body('password')?.notEmpty()?.withMessage('Password is required'),
  validate
];

const registerValidation = [
  body('full_name')?.trim()?.notEmpty()?.withMessage('Full name is required'),
  body('email')?.isEmail()?.withMessage('Valid email is required'),
  body('password')?.isLength({ min: 6 })?.withMessage('Password must be at least 6 characters'),
  body('role_id')?.isInt()?.withMessage('Valid role ID is required'),
  validate
];

const orderValidation = [
  body('restaurant_id')?.isInt()?.withMessage('Valid restaurant ID is required'),
  body('items')?.isArray({ min: 1 })?.withMessage('At least one item is required'),
  body('items.*.item_id')?.isInt()?.withMessage('Valid item ID is required'),
  body('items.*.quantity')?.isInt({ min: 1 })?.withMessage('Quantity must be at least 1'),
  validate
];

const menuItemValidation = [
  body('restaurant_id')?.isInt()?.withMessage('Valid restaurant ID is required'),
  body('item_name')?.trim()?.notEmpty()?.withMessage('Item name is required'),
  body('price')?.isFloat({ min: 0 })?.withMessage('Valid price is required'),
  validate
];

module.exports = {
  validate,
  loginValidation,
  registerValidation,
  orderValidation,
  menuItemValidation
};