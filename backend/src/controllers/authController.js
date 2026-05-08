const { validationResult } = require('express-validator');
const AuthService = require('../services/authService');

/**
 * Контроллер аутентификации.
 * Обрабатывает HTTP-запросы и делегирует логику в AuthService.
 */
const AuthController = {
  /**
   * POST /api/auth/register
   */
  async register(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const { name, email, password } = req.body;
      const { user, token } = await AuthService.register({ name, email, password });

      res.status(201).json({
        success: true,
        message: 'Регистрация успешна',
        data: { user, token }
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * POST /api/auth/login
   */
  async login(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const { email, password } = req.body;
      const { user, token } = await AuthService.login({ email, password });

      res.json({
        success: true,
        message: 'Вход выполнен',
        data: { user, token }
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * GET /api/auth/me — получить текущего пользователя
   */
  async getMe(req, res, next) {
    try {
      const { id, email, name } = req.user;
      res.json({
        success: true,
        data: { id, email, name }
      });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = AuthController;
