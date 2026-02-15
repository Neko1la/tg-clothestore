import { requireAdmin } from '../lib/telegram.js';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function GET(request) {
  const initData = request.headers.get('X-Telegram-Init-Data') || '';
  const userId = requireAdmin(initData);
  if (userId === null) {
    return json({ error: 'Access denied' }, 403);
  }
  return json({ ok: true, userId });
}
