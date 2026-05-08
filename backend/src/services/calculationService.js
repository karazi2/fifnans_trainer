/**
 * Сервис расчёта финансовых показателей.
 *
 * Финансовая модель:
 *   financialBalance   = income - expenses - obligations
 *   savingsRate        = ((income - expenses - obligations) / income) * 100
 *   projectedSavings   = currentSavings + periodsCount * (income - expenses - obligations)
 */
const CalculationService = {
  /**
   * Финансовый баланс за один период
   */
  calculateBalance(income, expenses, obligations) {
    return income - expenses - obligations;
  },

  /**
   * Уровень сбережений, %
   * При income = 0 возвращает 0 (защита от деления на ноль)
   */
  calculateSavingsRate(income, expenses, obligations) {
    if (income === 0) return 0;
    return ((income - expenses - obligations) / income) * 100;
  },

  /**
   * Прогноз накоплений на горизонт periodsCount периодов
   */
  calculateProjectedSavings(currentSavings, periodsCount, income, expenses, obligations) {
    const periodBalance = income - expenses - obligations;
    return currentSavings + periodsCount * periodBalance;
  },

  /**
   * Совокупный доход за все периоды
   */
  calculateTotalIncome(income, periodsCount) {
    return income * periodsCount;
  },

  /**
   * Совокупные расходы (включая обязательства) за все периоды
   */
  calculateTotalExpenses(expenses, obligations, periodsCount) {
    return (expenses + obligations) * periodsCount;
  },

  /**
   * Главный метод — рассчитывает все показатели сценария.
   * @param {Object} scenario - запись сценария из БД
   * @param {Object|null} profile - финансовый профиль пользователя (для currentSavings)
   * @returns {Object} результаты расчёта + periodsData для графиков
   */
  calculateScenario(scenario, profile) {
    // Явное приведение к числу: PostgreSQL возвращает NUMERIC как строки
    const income       = parseFloat(scenario.planned_income)      || 0;
    const expenses     = parseFloat(scenario.planned_expenses)    || 0;
    const obligations  = parseFloat(scenario.planned_obligations) || 0;
    const periodsCount = parseInt(scenario.periods_count)         || 1;

    const currentSavings = profile ? parseFloat(profile.savings || 0) : 0;

    const financialBalance  = this.calculateBalance(income, expenses, obligations);
    const savingsRate       = this.calculateSavingsRate(income, expenses, obligations);
    const projectedSavings  = this.calculateProjectedSavings(
      currentSavings, periodsCount, income, expenses, obligations
    );
    const totalIncome    = this.calculateTotalIncome(income, periodsCount);
    const totalExpenses  = this.calculateTotalExpenses(expenses, obligations, periodsCount);
    const periodsData    = this._buildPeriodsData(
      currentSavings, periodsCount, income, expenses, obligations
    );

    return {
      totalIncome,
      totalExpenses,
      financialBalance,
      savingsRate: parseFloat(savingsRate.toFixed(4)),
      projectedSavings,
      periodsData
    };
  },

  /**
   * Данные по каждому периоду для построения графиков
   */
  _buildPeriodsData(initialSavings, periodsCount, income, expenses, obligations) {
    const data = [];
    let cumulativeSavings = parseFloat(initialSavings) || 0;
    const inc    = parseFloat(income)      || 0;
    const exp    = parseFloat(expenses)    || 0;
    const obl    = parseFloat(obligations) || 0;
    const periods = parseInt(periodsCount) || 1;
    const periodBalance = inc - exp - obl;

    for (let i = 1; i <= periods; i++) {
      cumulativeSavings += periodBalance;
      data.push({
        period: i,
        income: inc,
        expenses: exp + obl,       // суммарные расходы для графика
        balance: periodBalance,
        cumulativeSavings: parseFloat(cumulativeSavings.toFixed(2))
      });
    }

    return data;
  }
};

module.exports = CalculationService;
