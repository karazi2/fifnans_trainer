const ScenarioModel = require('../models/Scenario');
const ScenarioResultModel = require('../models/ScenarioResult');
const FinancialProfileModel = require('../models/FinancialProfile');
const CalculationService = require('./calculationService');
const { createError } = require('../middleware/errorHandler');

/**
 * Сервис управления финансовыми сценариями.
 */
const ScenarioService = {
  /**
   * Получить все сценарии пользователя
   */
  async getAll(userId) {
    const scenarios = await ScenarioModel.findAllByUserId(userId);

    // Для каждого сценария подгружаем последний результат расчёта
    const scenariosWithResults = await Promise.all(
      scenarios.map(async (s) => {
        const result = await ScenarioResultModel.findByScenarioId(s.id);
        return { ...s, lastResult: result };
      })
    );

    return scenariosWithResults;
  },

  /**
   * Получить сценарий по ID
   */
  async getById(id, userId) {
    const scenario = await ScenarioModel.findById(id, userId);
    if (!scenario) {
      throw createError('Сценарий не найден', 404);
    }

    const lastResult = await ScenarioResultModel.findByScenarioId(id);
    return { ...scenario, lastResult };
  },

  /**
   * Создать сценарий
   */
  async create(userId, data) {
    const scenario = await ScenarioModel.create({
      userId,
      financialProfileId: data.financialProfileId || null,
      name: data.name,
      description: data.description,
      type: data.type || 'base',
      plannedIncome: data.plannedIncome || 0,
      plannedExpenses: data.plannedExpenses || 0,
      plannedObligations: data.plannedObligations || 0,
      periodsCount: data.periodsCount || 12
    });

    return scenario;
  },

  /**
   * Обновить сценарий
   */
  async update(id, userId, data) {
    const existing = await ScenarioModel.findById(id, userId);
    if (!existing) {
      throw createError('Сценарий не найден', 404);
    }

    const updated = await ScenarioModel.update(id, {
      name: data.name,
      description: data.description,
      type: data.type,
      plannedIncome: data.plannedIncome,
      plannedExpenses: data.plannedExpenses,
      plannedObligations: data.plannedObligations,
      periodsCount: data.periodsCount
    });

    return updated;
  },

  /**
   * Удалить сценарий
   */
  async delete(id, userId) {
    const deleted = await ScenarioModel.delete(id, userId);
    if (!deleted) {
      throw createError('Сценарий не найден', 404);
    }
    return true;
  },

  /**
   * Запустить расчёт показателей сценария.
   * Результаты сохраняются в БД и возвращаются клиенту.
   */
  async calculate(id, userId) {
    const scenario = await ScenarioModel.findById(id, userId);
    if (!scenario) {
      throw createError('Сценарий не найден', 404);
    }

    // Загружаем профиль для получения текущих накоплений
    let profile = null;
    if (scenario.financial_profile_id) {
      profile = await FinancialProfileModel.findById(scenario.financial_profile_id);
    } else {
      profile = await FinancialProfileModel.findByUserId(userId);
    }

    // Выполняем расчёт
    const calcResult = CalculationService.calculateScenario(scenario, profile);

    // Удаляем предыдущие результаты (пересчёт)
    await ScenarioResultModel.deleteByScenarioId(id);

    // Сохраняем новый результат
    const savedResult = await ScenarioResultModel.create({
      scenarioId: id,
      totalIncome: calcResult.totalIncome,
      totalExpenses: calcResult.totalExpenses,
      financialBalance: calcResult.financialBalance,
      savingsRate: calcResult.savingsRate,
      projectedSavings: calcResult.projectedSavings
    });

    return {
      ...savedResult,
      periodsData: calcResult.periodsData,
      scenario
    };
  },

  /**
   * Получить результаты расчёта сценария
   */
  async getResults(id, userId) {
    const scenario = await ScenarioModel.findById(id, userId);
    if (!scenario) {
      throw createError('Сценарий не найден', 404);
    }

    const result = await ScenarioResultModel.findByScenarioId(id);
    if (!result) {
      throw createError('Расчёт ещё не выполнен. Запустите расчёт через POST /calculate', 404);
    }

    return { result, scenario };
  }
};

module.exports = ScenarioService;
