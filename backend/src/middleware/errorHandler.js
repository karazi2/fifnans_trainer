/**
 * Централизованный обработчик ошибок Express.
 * Перехватывает все неожиданные ошибки и возвращает
 * единообразный JSON-ответ с информацией об ошибке.
 */
const errorHandler = (err, req, res, next) => {
  console.error('Ошибка сервера:', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    url: req.originalUrl,
    method: req.method,
  });

  // Ошибки валидации PostgreSQL (duplicate key, etc.)
  if (err.code === '23505') {
    return res.status(409).json({
      success: false,
      message: 'Запись с такими данными уже существует'
    });
  }

  if (err.code === '23503') {
    return res.status(400).json({
      success: false,
      message: 'Ссылка на несуществующую запись'
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Внутренняя ошибка сервера',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * Создаёт объект ошибки с HTTP-статусом.
 */
const createError = (message, statusCode = 500) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

module.exports = { errorHandler, createError };
