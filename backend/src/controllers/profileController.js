const { validationResult } = require('express-validator');
const ProfileService = require('../services/profileService');

/**
 * Контроллер финансового профиля пользователя.
 */
const ProfileController = {
  /**
   * GET /api/profile
   */
  async getProfile(req, res, next) {
    try {
      const profile = await ProfileService.getProfile(req.user.id);
      res.json({
        success: true,
        data: profile
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * POST /api/profile
   */
  async createProfile(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const profile = await ProfileService.createProfile(req.user.id, req.body);
      res.status(201).json({
        success: true,
        message: 'Финансовый профиль создан',
        data: profile
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * PUT /api/profile/:id
   */
  async updateProfile(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const profile = await ProfileService.updateProfile(
        parseInt(req.params.id),
        req.user.id,
        req.body
      );

      res.json({
        success: true,
        message: 'Профиль обновлён',
        data: profile
      });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = ProfileController;
