const pool = require('../config/database');

/**
 * Модель финансового сценария.
 */
const ScenarioModel = {
  /**
   * Получить все сценарии пользователя
   */
  async findAllByUserId(userId) {
    const result = await pool.query(
      `SELECT s.*
       FROM scenarios s
       WHERE s.user_id = $1
       ORDER BY s.updated_at DESC`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Найти сценарий по ID (с проверкой принадлежности пользователю)
   */
  async findById(id, userId) {
    const result = await pool.query(
      `SELECT s.*, fp.savings AS profile_savings
       FROM scenarios s
       LEFT JOIN financial_profiles fp ON s.financial_profile_id = fp.id
       WHERE s.id = $1 AND s.user_id = $2`,
      [id, userId]
    );
    return result.rows[0] || null;
  },

  /**
   * Создать новый сценарий
   */
  async create({
    userId, financialProfileId, name, description, type,
    plannedIncome, plannedExpenses, plannedObligations, periodsCount
  }) {
    const result = await pool.query(
      `INSERT INTO scenarios
         (user_id, financial_profile_id, name, description, type,
          planned_income, planned_expenses, planned_obligations, periods_count)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        userId, financialProfileId, name, description || '', type || 'base',
        plannedIncome, plannedExpenses, plannedObligations, periodsCount || 12
      ]
    );
    return result.rows[0];
  },

  /**
   * Обновить сценарий
   */
  async update(id, {
    name, description, type, plannedIncome, plannedExpenses,
    plannedObligations, periodsCount
  }) {
    const result = await pool.query(
      `UPDATE scenarios
       SET name = $1, description = $2, type = $3,
           planned_income = $4, planned_expenses = $5,
           planned_obligations = $6, periods_count = $7,
           updated_at = NOW()
       WHERE id = $8
       RETURNING *`,
      [
        name, description, type, plannedIncome, plannedExpenses,
        plannedObligations, periodsCount, id
      ]
    );
    return result.rows[0] || null;
  },

  /**
   * Удалить сценарий
   */
  async delete(id, userId) {
    const result = await pool.query(
      'DELETE FROM scenarios WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, userId]
    );
    return result.rowCount > 0;
  }
};

module.exports = ScenarioModel;
