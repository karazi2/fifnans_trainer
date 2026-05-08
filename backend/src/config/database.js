const { Pool } = require('pg')
require('dotenv').config()


/**
 * Пул подключений к PostgreSQL.
 * Используем пул для эффективного управления соединениями
 * при одновременных запросах от нескольких пользователей.
 */
const pool = new Pool({
	host: process.env.DB_HOST || 'localhost',
	port: parseInt(process.env.DB_PORT) || 5432,
	database: process.env.DB_NAME || 'finans_trainer',
	user: process.env.DB_USER || 'postgres',
	password: String(process.env.DB_PASSWORD || ''),
	max: 20,
	idleTimeoutMillis: 30000,
	connectionTimeoutMillis: 2000,
})

// Логируем только первое подключение (пул создаёт соединения по мере необходимости)
let _firstConnect = false;
pool.on('connect', () => {
  if (!_firstConnect) {
    console.log('PostgreSQL: пул подключений готов');
    _firstConnect = true;
  }
})

pool.on('error', err => {
	console.error('PostgreSQL: неожиданная ошибка соединения', err)
	process.exit(-1)
})

module.exports = pool
