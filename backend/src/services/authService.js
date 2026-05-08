const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/User');
const { createError } = require('../middleware/errorHandler');

/**
 * Сервис аутентификации.
 * Содержит бизнес-логику регистрации и входа пользователя.
 */
const AuthService = {
  /**
   * Регистрация нового пользователя
   */
  async register({ name, email, password }) {
    // Проверяем, не занят ли email
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      throw createError('Пользователь с таким email уже зарегистрирован', 409);
    }

    // Хешируем пароль (соль 10 раундов)
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Создаём пользователя
    const user = await UserModel.create({ name, email, passwordHash });

    // Генерируем JWT
    const token = AuthService._generateToken(user);

    return { user, token };
  },

  /**
   * Вход пользователя
   */
  async login({ email, password }) {
    // Ищем пользователя (включая хеш пароля)
    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw createError('Неверный email или пароль', 401);
    }

    // Проверяем пароль
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      throw createError('Неверный email или пароль', 401);
    }

    // Генерируем JWT
    const token = AuthService._generateToken(user);

    // Возвращаем без хеша пароля
    const { password_hash, ...safeUser } = user;
    return { user: safeUser, token };
  },

  /**
   * Генерация JWT-токена
   */
  _generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  }
};

module.exports = AuthService;
