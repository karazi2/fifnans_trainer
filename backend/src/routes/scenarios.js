const express = require('express');
const { body } = require('express-validator');
const ScenarioController = require('../controllers/scenarioController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Все маршруты требуют авторизации
router.use(authenticateToken);

// Валидация сценария
const scenarioValidation = [
  body('name').trim().notEmpty().withMessage('Название сценария обязательно'),
  body('type')
    .optional()
    .isIn(['base', 'alternative'])
    .withMessage('Тип сценария: base или alternative'),
  body('plannedIncome')
    .optional()
    .isNumeric()
    .withMessage('Планируемый доход должен быть числом'),
  body('plannedExpenses')
    .optional()
    .isNumeric()
    .withMessage('Планируемые расходы должны быть числом'),
  body('plannedObligations')
    .optional()
    .isNumeric()
    .withMessage('Обязательства должны быть числом'),
  body('periodsCount')
    .optional()
    .isInt({ min: 1, max: 360 })
    .withMessage('Количество периодов: от 1 до 360')
];

router.get('/',                 ScenarioController.getAll);
router.get('/:id',              ScenarioController.getById);
router.post('/',                scenarioValidation, ScenarioController.create);
router.put('/:id',              scenarioValidation, ScenarioController.update);
router.delete('/:id',           ScenarioController.delete);
router.post('/:id/calculate',   ScenarioController.calculate);
router.get('/:id/results',      ScenarioController.getResults);

module.exports = router;
