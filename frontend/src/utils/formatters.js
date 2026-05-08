/**
 * Утилиты форматирования для отображения финансовых данных
 */

/**
 * Форматировать число как денежную сумму в рублях
 */
export function formatCurrency(value, currency = '₽') {
  if (value === null || value === undefined) return '—';
  const num = parseFloat(value);
  if (isNaN(num)) return '—';
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(num) + ' ' + currency;
}

/**
 * Форматировать процент
 */
export function formatPercent(value) {
  if (value === null || value === undefined) return '—';
  const num = parseFloat(value);
  if (isNaN(num)) return '—';
  return num.toFixed(2) + '%';
}

/**
 * Форматировать дату
 */
export function formatDate(dateString) {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  });
}

/**
 * Тип сценария на русском
 */
export function getScenarioTypeLabel(type) {
  return type === 'base' ? 'Базовый' : 'Альтернативный';
}

/**
 * Определить класс CSS на основе значения (положительное/отрицательное)
 */
export function getValueClass(value) {
  const num = parseFloat(value);
  if (num > 0) return 'positive';
  if (num < 0) return 'negative';
  return '';
}
