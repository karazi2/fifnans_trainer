const pool = require('../config/database');

/**
 * Модель финансового профиля.
 * Хранит базовые финансовые показатели пользователя.
 */
const FinancialProfileModel = {
  /**
   * Получить профиль пользователя (последний актуальный)
   */
  async findByUserId(userId) {
    const result = await pool.query(
      `SELECT * FROM financial_profiles
       WHERE user_id = $1
       ORDER BY updated_at DESC
       LIMIT 1`,
      [userId]
    );
    return result.rows[0] || null;
  },

  /**
   * Найти профиль по ID
   */
  async findById(id) {
    const result = await pool.query(
      'SELECT * FROM financial_profiles WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  /**
   * Создать новый финансовый профиль
   */
  async create({ userId, totalIncome, totalExpenses, savings, obligations, periodType }) {
    const result = await pool.query(
      `INSERT INTO financial_profiles
         (user_id, total_income, total_expenses, savings, obligations, period_type)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [userId, totalIncome, totalExpenses, savings, obligations, periodType || 'month']
    );
    return result.rows[0];
  },

  /**
   * Обновить финансовый профиль
   */
  async update(id, { totalIncome, totalExpenses, savings, obligations, periodType }) {
    const result = await pool.query(
      `UPDATE financial_profiles
       SET total_income = $1, total_expenses = $2, savings = $3,
           obligations = $4, period_type = $5, updated_at = NOW()
       WHERE id = $6
       RETURNING *`,
      [totalIncome, totalExpenses, savings, obligations, periodType, id]
    );
    return result.rows[0] || null;
  }
};

module.exports = FinancialProfileModel;
