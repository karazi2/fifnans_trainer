/**
 * Точка входа API-слоя.
 * Реэкспортирует базовый клиент и все API-модули.
 */
export { default }            from './client';
export { default as authAPI }      from './auth';
export { default as profileAPI }   from './profile';
export { default as scenariosAPI } from './scenarios';
