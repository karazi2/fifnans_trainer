const pool = require('../config/database');

/**
 * Модель пользователя.
 * Инкапсулирует все SQL-запросы, связанные с таблицей users.
 */
const UserModel = {
  /**
   * Найти пользователя по email
   */
  async findByEmail(email) {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0] || null;
  },

  /**
   * Найти пользователя по ID
   */
  async findById(id) {
    const result = await pool.query(
      'SELECT id, name, email, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  /**
   * Создать нового пользователя
   */
  async create({ name, email, passwordHash }) {
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name, email, passwordHash]
    );
    return result.rows[0];
  },

  /**
   * Обновить данные пользователя
   */
  async update(id, { name }) {
    const result = await pool.query(
      `UPDATE users SET name = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, name, email, updated_at`,
      [name, id]
    );
    return result.rows[0] || null;
  }
};

module.exports = UserModel;
