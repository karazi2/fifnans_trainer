const express = require('express');
const { body } = require('express-validator');
const ProfileController = require('../controllers/profileController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Все маршруты профиля требуют авторизации
router.use(authenticateToken);

// Валидация финансовых данных
// Все показатели профиля — за месяц, periodType больше не используется
const profileValidation = [
  body('totalIncome').isNumeric().withMessage('Доход должен быть числом'),
  body('totalExpenses').isNumeric().withMessage('Расходы должны быть числом'),
  body('savings').isNumeric().withMessage('Накопления должны быть числом'),
  body('obligations').isNumeric().withMessage('Обязательства должны быть числом')
];

router.get('/',    ProfileController.getProfile);
router.post('/',   profileValidation, ProfileController.createProfile);
router.put('/:id', profileValidation, ProfileController.updateProfile);

module.exports = router;
