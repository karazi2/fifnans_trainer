const { validationResult } = require('express-validator');
const ScenarioService = require('../services/scenarioService');

/**
 * Контроллер финансовых сценариев.
 */
const ScenarioController = {
  /**
   * GET /api/scenarios
   */
  async getAll(req, res, next) {
    try {
      const scenarios = await ScenarioService.getAll(req.user.id);
      res.json({ success: true, data: scenarios });
    } catch (err) {
      next(err);
    }
  },

  /**
   * GET /api/scenarios/:id
   */
  async getById(req, res, next) {
    try {
      const scenario = await ScenarioService.getById(
        parseInt(req.params.id),
        req.user.id
      );
      res.json({ success: true, data: scenario });
    } catch (err) {
      next(err);
    }
  },

  /**
   * POST /api/scenarios
   */
  async create(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const scenario = await ScenarioService.create(req.user.id, req.body);
      res.status(201).json({
        success: true,
        message: 'Сценарий создан',
        data: scenario
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * PUT /api/scenarios/:id
   */
  async update(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Ошибка валидации',
          errors: errors.array()
        });
      }

      const scenario = await ScenarioService.update(
        parseInt(req.params.id),
        req.user.id,
        req.body
      );
      res.json({
        success: true,
        message: 'Сценарий обновлён',
        data: scenario
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * DELETE /api/scenarios/:id
   */
  async delete(req, res, next) {
    try {
      await ScenarioService.delete(parseInt(req.params.id), req.user.id);
      res.json({ success: true, message: 'Сценарий удалён' });
    } catch (err) {
      next(err);
    }
  },

  /**
   * POST /api/scenarios/:id/calculate
   */
  async calculate(req, res, next) {
    try {
      const result = await ScenarioService.calculate(
        parseInt(req.params.id),
        req.user.id
      );
      res.json({
        success: true,
        message: 'Расчёт выполнен',
        data: result
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * GET /api/scenarios/:id/results
   */
  async getResults(req, res, next) {
    try {
      const data = await ScenarioService.getResults(
        parseInt(req.params.id),
        req.user.id
      );
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = ScenarioController;
