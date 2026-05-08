require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes      = require('./routes/auth');
const profileRoutes   = require('./routes/profile');
const scenarioRoutes  = require('./routes/scenarios');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================
// Middleware
// ============================================================
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================================
// Маршруты API
// ============================================================
app.use('/api/auth',      authRoutes);
app.use('/api/profile',   profileRoutes);
app.use('/api/scenarios', scenarioRoutes);

// Корневой маршрут — проверка работоспособности
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Финансовый тренажёр API работает',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Маршрут для неизвестных путей
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Маршрут ${req.originalUrl} не найден`
  });
});

// ============================================================
// Обработчик ошибок (должен быть последним!)
// ============================================================
app.use(errorHandler);

// ============================================================
// Запуск сервера
// ============================================================
app.listen(PORT, () => {
  console.log(`\n=================================`);
  console.log(`  Финансовый тренажёр — Backend`);
  console.log(`=================================`);
  console.log(`  Сервер запущен на порту ${PORT}`);
  console.log(`  Режим: ${process.env.NODE_ENV || 'development'}`);
  console.log(`  URL: http://localhost:${PORT}/api`);
  console.log(`=================================\n`);
});

module.exports = app;
