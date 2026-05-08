const jwt = require('jsonwebtoken');

/**
 * Middleware для проверки JWT-токена.
 * Извлекает токен из заголовка Authorization,
 * верифицирует его и прикрепляет данные пользователя к req.user.
 */
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Токен авторизации не предоставлен'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Недействительный или истёкший токен'
      });
    }
    req.user = user; // { id, email, name }
    next();
  });
};

module.exports = { authenticateToken };
