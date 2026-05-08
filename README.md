# Финансовый тренажёр

Веб-сервис для моделирования личных финансовых сценариев, анализа последствий финансовых решений и повышения финансовой грамотности.

## Стек технологий

| Слой       | Технология                  |
|------------|-----------------------------|
| Frontend   | React 18, React Router 6    |
| Backend    | Node.js, Express 4          |
| База данных| PostgreSQL                  |
| Графики    | Chart.js 4, react-chartjs-2 |
| Авторизация| JWT (jsonwebtoken)          |
| Безопасность| bcryptjs                   |

## Структура проекта

```
Finans_trainer/
├── backend/
│   ├── database/
│   │   └── schema.sql          # SQL-схема PostgreSQL
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js     # Пул подключений pg
│   │   ├── middleware/
│   │   │   ├── auth.js         # JWT-проверка
│   │   │   └── errorHandler.js # Централизованные ошибки
│   │   ├── models/             # SQL-запросы (Data Access Layer)
│   │   │   ├── User.js
│   │   │   ├── FinancialProfile.js
│   │   │   ├── Scenario.js
│   │   │   └── ScenarioResult.js
│   │   ├── services/           # Бизнес-логика
│   │   │   ├── authService.js
│   │   │   ├── profileService.js
│   │   │   ├── scenarioService.js
│   │   │   └── calculationService.js
│   │   ├── controllers/        # HTTP-обработчики
│   │   │   ├── authController.js
│   │   │   ├── profileController.js
│   │   │   └── scenarioController.js
│   │   ├── routes/             # Express-маршруты
│   │   │   ├── auth.js
│   │   │   ├── profile.js
│   │   │   └── scenarios.js
│   │   └── server.js           # Точка входа Express
│   ├── .env                    # Переменные окружения
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── api/                # HTTP-клиенты
        │   ├── client.js       # Axios-инстанс
        │   ├── auth.js
        │   ├── profile.js
        │   ├── scenarios.js
        │   └── index.js
        ├── components/
        │   ├── charts/         # Chart.js компоненты
        │   │   ├── BalanceChart.jsx
        │   │   ├── SavingsChart.jsx
        │   │   └── ComparisonChart.jsx
        │   ├── common/
        │   │   ├── Header.jsx
        │   │   ├── PrivateRoute.jsx
        │   │   └── LoadingSpinner.jsx
        │   └── forms/
        │       ├── ProfileForm.jsx
        │       └── ScenarioForm.jsx
        ├── context/
        │   └── AuthContext.jsx  # Глобальное состояние авторизации
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── LoginPage.jsx
        │   ├── RegisterPage.jsx
        │   ├── ProfilePage.jsx
        │   ├── ScenariosPage.jsx
        │   ├── ScenarioDetailPage.jsx
        │   ├── ResultsPage.jsx
        │   └── ComparePage.jsx
        ├── utils/
        │   └── formatters.js   # Форматирование валюты/дат/процентов
        ├── App.jsx
        └── index.jsx
```

---

## Запуск проекта локально

### 1. Требования

- Node.js >= 18
- PostgreSQL >= 14
- npm >= 9

### 2. Настройка базы данных

```sql
-- В psql или pgAdmin создайте базу данных:
CREATE DATABASE finans_trainer;
```

Затем выполните SQL-схему:

```bash
psql -U postgres -d finans_trainer -f backend/database/schema.sql
```

### 3. Настройка Backend

```bash
cd backend

# Скопируйте файл переменных окружения
cp .env.example .env
```

Откройте `backend/.env` и укажите данные вашей БД:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=finans_trainer
DB_USER=postgres
DB_PASSWORD=ваш_пароль
JWT_SECRET=придумайте_длинный_секретный_ключ
JWT_EXPIRES_IN=7d
```

Установите зависимости и запустите:

```bash
npm install
npm run dev     # режим разработки (nodemon)
# или
npm start       # продакшн-режим
```

Сервер запустится на `http://localhost:5000`

Проверка: `http://localhost:5000/api/health` должна вернуть `{"success": true}`

### 4. Запуск Frontend

```bash
cd frontend
npm install
npm start
```

Приложение откроется на `http://localhost:3000`

> Frontend автоматически проксирует запросы `/api/*` на `http://localhost:5000` (настроено в `package.json` → `"proxy"`).

---

## API Endpoints

### Авторизация

| Метод | URL                  | Описание           | Auth |
|-------|----------------------|--------------------|------|
| POST  | /api/auth/register   | Регистрация        | —    |
| POST  | /api/auth/login      | Вход               | —    |
| GET   | /api/auth/me         | Текущий пользователь | JWT |

### Финансовый профиль

| Метод | URL                  | Описание           | Auth |
|-------|----------------------|--------------------|------|
| GET   | /api/profile         | Получить профиль   | JWT  |
| POST  | /api/profile         | Создать профиль    | JWT  |
| PUT   | /api/profile/:id     | Обновить профиль   | JWT  |

### Сценарии

| Метод | URL                           | Описание              | Auth |
|-------|-------------------------------|-----------------------|------|
| GET   | /api/scenarios                | Список сценариев      | JWT  |
| POST  | /api/scenarios                | Создать сценарий      | JWT  |
| GET   | /api/scenarios/:id            | Получить сценарий     | JWT  |
| PUT   | /api/scenarios/:id            | Обновить сценарий     | JWT  |
| DELETE| /api/scenarios/:id            | Удалить сценарий      | JWT  |
| POST  | /api/scenarios/:id/calculate  | Запустить расчёт      | JWT  |
| GET   | /api/scenarios/:id/results    | Получить результаты   | JWT  |

---

## Примеры запросов и ответов API

### Регистрация

**POST /api/auth/register**
```json
{
  "name": "Иван Иванов",
  "email": "ivan@example.com",
  "password": "secure123"
}
```

**Ответ (201):**
```json
{
  "success": true,
  "message": "Регистрация успешна",
  "data": {
    "user": {
      "id": 1,
      "name": "Иван Иванов",
      "email": "ivan@example.com",
      "created_at": "2026-04-13T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Создание сценария

**POST /api/scenarios** *(Authorization: Bearer <token>)*
```json
{
  "name": "Сценарий с повышением зарплаты",
  "description": "Моделирую ситуацию после повышения до 100 000 ₽",
  "type": "alternative",
  "plannedIncome": 100000,
  "plannedExpenses": 60000,
  "plannedSavingsContribution": 10000,
  "plannedObligations": 15000,
  "periodsCount": 12
}
```

### Запуск расчёта

**POST /api/scenarios/1/calculate**

**Ответ (200):**
```json
{
  "success": true,
  "message": "Расчёт выполнен",
  "data": {
    "id": 1,
    "scenario_id": 1,
    "total_income": 1200000,
    "total_expenses": 720000,
    "financial_balance": 40000,
    "savings_rate": 40.0000,
    "projected_savings": 680000,
    "created_at": "2026-04-13T10:05:00.000Z",
    "periodsData": [
      { "period": 1, "income": 100000, "expenses": 60000, "balance": 40000, "cumulativeSavings": 90000 },
      { "period": 2, "income": 100000, "expenses": 60000, "balance": 40000, "cumulativeSavings": 140000 }
    ]
  }
}
```

---

## Логика расчётов

| Показатель              | Формула                                                                 |
|-------------------------|-------------------------------------------------------------------------|
| Финансовый баланс       | `income - expenses`                                                     |
| Уровень сбережений, %   | `((income - expenses) / income) * 100` (0 если income = 0)             |
| Прогноз накоплений      | `currentSavings + periodsCount * (income - expenses + savingsContrib)` |
| Общий доход             | `income * periodsCount`                                                 |
| Общие расходы           | `expenses * periodsCount`                                               |

---

## Тестовые данные

Схема содержит демо-пользователя:

| Поле     | Значение          |
|----------|-------------------|
| Email    | demo@example.com  |
| Пароль   | demo1234          |

После входа создайте профиль и несколько сценариев для демонстрации всех функций.

---

## Как запустить оба сервиса одной командой

Установите `concurrently` в корне проекта:

```bash
npm install -g concurrently
concurrently "cd backend && npm run dev" "cd frontend && npm start"
```

Или создайте `package.json` в корне:

```json
{
  "scripts": {
    "dev": "concurrently \"cd backend && npm run dev\" \"cd frontend && npm start\""
  }
}
```

---

## Соответствие требованиям ВКР

| Требование                               | Реализация                                          |
|------------------------------------------|-----------------------------------------------------|
| Клиент-серверная архитектура             | React (SPA) + Node.js/Express REST API              |
| База данных PostgreSQL                   | 4 нормализованные таблицы с FK и индексами          |
| Регистрация и авторизация                | JWT + bcrypt, middleware-защита маршрутов            |
| Финансовый профиль пользователя          | Сущность FinancialProfile, CRUD API                 |
| Создание и редактирование сценариев      | Сущность Scenario, полный CRUD                      |
| Расчёт ключевых финансовых показателей   | calculationService.js — баланс, сбережения, прогноз |
| Визуализация через графики               | Chart.js — линейные и столбчатые диаграммы          |
| Сравнение сценариев                      | ComparePage с ComparisonChart и таблицей разниц     |
| Сохранение и повторный запуск расчётов   | ScenarioResult в БД, endpoint /calculate            |
| Разделение ответственности               | Routes → Controllers → Services → Models            |
"# fifnans_trainer" 
