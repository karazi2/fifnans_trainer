const FinancialProfileModel = require('../models/FinancialProfile');
const { createError } = require('../middleware/errorHandler');

/**
 * Сервис управления финансовым профилем пользователя.
 */
const ProfileService = {
  /**
   * Получить профиль пользователя
   */
  async getProfile(userId) {
    const profile = await FinancialProfileModel.findByUserId(userId);
    return profile; // может быть null, если профиль ещё не создан
  },

  /**
   * Создать профиль пользователя
   */
  async createProfile(userId, data) {
    const existing = await FinancialProfileModel.findByUserId(userId);
    if (existing) {
      throw createError('Финансовый профиль уже существует. Используйте PUT для обновления', 409);
    }

    const profile = await FinancialProfileModel.create({
      userId,
      totalIncome: data.totalIncome || 0,
      totalExpenses: data.totalExpenses || 0,
      savings: data.savings || 0,
      obligations: data.obligations || 0,
      periodType: 'month'   // все показатели профиля — за месяц
    });

    return profile;
  },

  /**
   * Обновить профиль пользователя
   */
  async updateProfile(profileId, userId, data) {
    const existing = await FinancialProfileModel.findById(profileId);
    if (!existing) {
      throw createError('Профиль не найден', 404);
    }
    if (existing.user_id !== userId) {
      throw createError('Нет прав для редактирования этого профиля', 403);
    }

    const updated = await FinancialProfileModel.update(profileId, {
      totalIncome: data.totalIncome,
      totalExpenses: data.totalExpenses,
      savings: data.savings,
      obligations: data.obligations,
      periodType: 'month'   // фиксировано — всегда месяц
    });

    return updated;
  }
};

module.exports = ProfileService;
