const pool = require('../config/database');

/**
 * Модель результатов расчёта сценария.
 */
const ScenarioResultModel = {
  /**
   * Получить последний результат расчёта сценария
   */
  async findByScenarioId(scenarioId) {
    const result = await pool.query(
      `SELECT * FROM scenario_results
       WHERE scenario_id = $1
       ORDER BY created_at DESC
       LIMIT 1`,
      [scenarioId]
    );
    return result.rows[0] || null;
  },

  /**
   * Получить историю всех расчётов сценария
   */
  async findAllByScenarioId(scenarioId) {
    const result = await pool.query(
      `SELECT * FROM scenario_results
       WHERE scenario_id = $1
       ORDER BY created_at DESC`,
      [scenarioId]
    );
    return result.rows;
  },

  /**
   * Сохранить результат расчёта
   */
  async create({
    scenarioId, totalIncome, totalExpenses,
    financialBalance, savingsRate, projectedSavings
  }) {
    const result = await pool.query(
      `INSERT INTO scenario_results
         (scenario_id, total_income, total_expenses,
          financial_balance, savings_rate, projected_savings)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        scenarioId, totalIncome, totalExpenses,
        financialBalance, savingsRate, projectedSavings
      ]
    );
    return result.rows[0];
  },

  /**
   * Удалить все результаты сценария (перед пересчётом)
   */
  async deleteByScenarioId(scenarioId) {
    await pool.query(
      'DELETE FROM scenario_results WHERE scenario_id = $1',
      [scenarioId]
    );
  }
};

module.exports = ScenarioResultModel;
