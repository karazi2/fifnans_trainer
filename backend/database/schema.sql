-- ============================================================
-- Финансовый тренажёр — схема базы данных PostgreSQL
-- ============================================================

-- Удаление таблиц при повторном запуске (в обратном порядке зависимостей)
DROP TABLE IF EXISTS scenario_results CASCADE;
DROP TABLE IF EXISTS scenarios CASCADE;
DROP TABLE IF EXISTS financial_profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================================
-- Таблица пользователей
-- ============================================================
CREATE TABLE users (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- Таблица финансовых профилей
-- Каждый пользователь имеет один актуальный профиль
-- ============================================================
CREATE TABLE financial_profiles (
    id              SERIAL PRIMARY KEY,
    user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total_income    NUMERIC(15, 2) NOT NULL DEFAULT 0,
    total_expenses  NUMERIC(15, 2) NOT NULL DEFAULT 0,
    savings         NUMERIC(15, 2) NOT NULL DEFAULT 0,
    obligations     NUMERIC(15, 2) NOT NULL DEFAULT 0,
    period_type     VARCHAR(10) NOT NULL DEFAULT 'month' CHECK (period_type IN ('month', 'year')),
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- Таблица финансовых сценариев
-- ============================================================
CREATE TABLE scenarios (
    id                          SERIAL PRIMARY KEY,
    user_id                     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    financial_profile_id        INTEGER REFERENCES financial_profiles(id) ON DELETE SET NULL,
    name                        VARCHAR(200) NOT NULL,
    description                 TEXT,
    type                        VARCHAR(20) NOT NULL DEFAULT 'base' CHECK (type IN ('base', 'alternative')),
    planned_income              NUMERIC(15, 2) NOT NULL DEFAULT 0,
    planned_expenses            NUMERIC(15, 2) NOT NULL DEFAULT 0,
    planned_obligations         NUMERIC(15, 2) NOT NULL DEFAULT 0,
    periods_count               INTEGER NOT NULL DEFAULT 12,
    period_type                 VARCHAR(10) NOT NULL DEFAULT 'month' CHECK (period_type IN ('month', 'year')),
    created_at                  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at                  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- Таблица результатов расчёта сценариев
-- ============================================================
CREATE TABLE scenario_results (
    id                  SERIAL PRIMARY KEY,
    scenario_id         INTEGER NOT NULL REFERENCES scenarios(id) ON DELETE CASCADE,
    total_income        NUMERIC(15, 2) NOT NULL,
    total_expenses      NUMERIC(15, 2) NOT NULL,
    financial_balance   NUMERIC(15, 2) NOT NULL,
    savings_rate        NUMERIC(8, 4) NOT NULL DEFAULT 0,
    projected_savings   NUMERIC(15, 2) NOT NULL,
    created_at          TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- Индексы для повышения производительности
-- ============================================================
CREATE INDEX idx_financial_profiles_user_id ON financial_profiles(user_id);
CREATE INDEX idx_scenarios_user_id ON scenarios(user_id);
CREATE INDEX idx_scenarios_profile_id ON scenarios(financial_profile_id);
CREATE INDEX idx_scenario_results_scenario_id ON scenario_results(scenario_id);

-- ============================================================
-- Тестовые данные (опционально, для демонстрации)
-- ============================================================
-- Пользователь demo@example.com / password: demo1234
INSERT INTO users (name, email, password_hash) VALUES
(
    'Демо Пользователь',
    'demo@example.com',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'  -- demo1234
);
