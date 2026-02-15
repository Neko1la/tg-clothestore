import { useEffect } from 'react';

export function useTelegramTheme() {
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;
    tg.ready();
    tg.expand();
    const theme = tg.themeParams;
    if (theme.bg_color) document.documentElement.style.setProperty('--tg-theme-bg-color', theme.bg_color);
    if (theme.text_color) document.documentElement.style.setProperty('--tg-theme-text-color', theme.text_color);
    if (theme.hint_color) document.documentElement.style.setProperty('--tg-theme-hint-color', theme.hint_color);
    if (theme.button_color) document.documentElement.style.setProperty('--tg-theme-button-color', theme.button_color);
    if (theme.button_text_color) document.documentElement.style.setProperty('--tg-theme-button-text-color', theme.button_text_color);
    if (theme.secondary_bg_color) document.documentElement.style.setProperty('--tg-theme-secondary-bg-color', theme.secondary_bg_color);
  }, []);
}
