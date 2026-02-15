import crypto from 'crypto';

const ALLOWED_ADMIN_ID = 892045851;
const BOT_TOKEN = process.env.BOT_TOKEN || '';

/**
 * Проверяет подпись Telegram initData и возвращает userId или null.
 * @param {string} initData - строка initData из Telegram.WebApp.initData
 * @returns {{ userId: number } | null}
 */
export function validateInitData(initData) {
  if (!initData || !BOT_TOKEN) return null;

  try {
    const urlParams = new URLSearchParams(initData);
    const hash = urlParams.get('hash');
    urlParams.delete('hash');
    urlParams.sort();

    let dataCheckString = '';
    for (const [key, value] of urlParams.entries()) {
      dataCheckString += `${key}=${value}\n`;
    }
    dataCheckString = dataCheckString.slice(0, -1);

    const secret = crypto.createHmac('sha256', 'WebAppData').update(BOT_TOKEN).digest();
    const calculatedHash = crypto.createHmac('sha256', secret).update(dataCheckString).digest('hex');

    if (calculatedHash !== hash) return null;

    const userStr = urlParams.get('user');
    if (!userStr) return null;
    const user = JSON.parse(userStr);
    const userId = user?.id;
    if (userId == null) return null;
    return { userId: Number(userId) };
  } catch {
    return null;
  }
}

export function isAdmin(userId) {
  return Number(userId) === ALLOWED_ADMIN_ID;
}

export function requireAdmin(initData) {
  const parsed = validateInitData(initData);
  if (!parsed) return null;
  return isAdmin(parsed.userId) ? parsed.userId : null;
}
