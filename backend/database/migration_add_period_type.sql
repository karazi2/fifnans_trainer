-- Миграция: добавить period_type к таблице scenarios
-- Запустить один раз: psql -U postgres -d finans_trainer -f migration_add_period_type.sql

ALTER TABLE scenarios
  ADD COLUMN IF NOT EXISTS period_type VARCHAR(10) NOT NULL DEFAULT 'month'
  CHECK (period_type IN ('month', 'year'));
