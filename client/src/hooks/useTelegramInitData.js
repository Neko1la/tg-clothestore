/**
 * Возвращает initData из Telegram Web App (для проверки админа на сервере).
 * Вне Telegram (браузер) пустая строка.
 */
export function getInitData() {
  if (typeof window === 'undefined') return '';
  return window.Telegram?.WebApp?.initData || '';
}

/**
 * Заголовки для запросов к админ-API (create/update/delete, upload).
 */
export function adminHeaders() {
  return {
    'X-Telegram-Init-Data': getInitData(),
  };
}
