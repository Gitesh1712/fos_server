const express = require('express');
const router = express?.Router();
const authController = require('../controllers/auth.controller');
const { loginValidation, registerValidation } = require('../middleware/validator');

router?.post('/login', loginValidation, authController?.login);
router?.post('/register', registerValidation, authController?.register);

module.exports = router;