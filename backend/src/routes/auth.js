const express = require('express');
const { body } = require('express-validator');
const AuthController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Валидация для регистрации
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Имя обязательно'),
  body('email').isEmail().normalizeEmail().withMessage('Некорректный email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Пароль должен содержать минимум 6 символов')
];

// Валидация для входа
const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Некорректный email'),
  body('password').notEmpty().withMessage('Пароль обязателен')
];

router.post('/register', registerValidation, AuthController.register);
router.post('/login',    loginValidation,    AuthController.login);
router.get('/me',        authenticateToken,  AuthController.getMe);

module.exports = router;
